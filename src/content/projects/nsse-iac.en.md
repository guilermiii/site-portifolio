---
slug: nsse-iac
lang: en
order: 4
title: NSSE IaC — Building an AWS E-commerce Infrastructure From Scratch
subtitle: An active work-in-progress handcrafted in Terraform (> 1.11): from Multi-AZ networking, Zero-Trust SSM, and automated patching toward SNS/SQS messaging, managed databases, and a kubeadm Kubernetes cluster.
category: Cloud & IaC • AWS (In Progress)
readingTime: 9 min
date: 2026-12
repoUrl: https://github.com/guilermiii/nsse-iac
repoLabel: nsse-iac Repository
diagramUrl: /images/nsse/nsse-target-architecture.svg
diagramAlt: Animated diagram of the target end-to-end AWS architecture for the NSSE e-commerce platform
tags: AWS, Terraform > 1.11, AWS SSM, Patch Management, S3 Lockfile, SQS/SNS, Ansible kubeadm
---

## 1. About the Project (and Why I'm Writing Every Line By Hand)

**NSSE (Not-So-Simple E-commerce)** is an **active hands-on build**. Every `.tf` file, reusable module, and Shell script is written manually as I work through each layer—adopting modern patterns along the way such as Terraform `> 1.11` native S3 state locking (`use_lockfile = true`) and AWS Provider `~> 6.0`.

This deep-dive separates **what is already built today** from **the final target architecture** across all 7 layers, documenting the actual trade-offs and code behind each decision.

---

## 2. Target End-to-End Architecture (The 5 Flows Above)

The animated diagram at the top maps out the complete platform once all 7 layers are finished:

1. **DNS & Edge Security (`site/`):** **Route 53** routes traffic into **CloudFront**, protected by **AWS WAF** and **ACM** TLS certificates.
2. **Static & Dynamic Split:** CloudFront serves the static frontend from a private **S3** bucket while forwarding API traffic to **Elastic Load Balancing (ELB)**.
3. **Compute & Kubernetes (`server/` + `observability/` + `ansible/`):** ELB balances traffic across private **EC2** Auto Scaling Groups (scaled with **CloudWatch + Metrics Insights**), where **Ansible** (using `aws_ec2` dynamic inventory) bootstraps a **Kubernetes (`kubeadm`)** cluster.
4. **Containers:** Worker nodes pull microservice images (`Main API`, `InvoiceGenerator`, `Notificator`) from **Amazon ECR**.
5. **Data & Event-Driven Messaging (`serverless/`):** **Amazon Aurora** (relational), **DocumentDB** (MongoDB-compatible), **Secrets Manager**, **S3** (invoices, reports, and logs), and an asynchronous checkout pipeline via **SNS fan-out → SQS + DLQ → SES**.

---

## 3. What Is Already Built Today (Stacks 01, 02 & 03)

![Currently implemented NSSE architecture across Stacks 01 to 03 and SSM Patching](/images/nsse/nsse-current-infra.svg)

Instead of keeping everything inside one fragile state file, every domain owns its own isolated S3 remote state:

### Stack 01 — `backend/`: Native S3 State Locking Without DynamoDB
With Terraform `> 1.11`, there is no longer a need to maintain a legacy DynamoDB table just for state locking. S3 handles it natively via `use_lockfile = true`, paired with `STS AssumeRole` and `external_id`:

```hcl
terraform {
  required_version = "> 1.11.0"
  backend "s3" {
    bucket       = "nsse-tf-state-files-guilermiiii"
    key          = "prod/main.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true # Native S3 state locking (no DynamoDB)
  }
}

provider "aws" {
  region = var.region
  default_tags { tags = var.tags }
  assume_role {
    role_arn    = var.assume_role.arn
    external_id = var.assume_role.external_id
  }
}
```

### Stack 02 — `network/`: `/27` Subnets, AWS 5 Reserved IPs & 2 NAT Gateways
The `10.0.0.0/24` VPC is carved into four `/27` subnets across `us-east-1a` and `us-east-1b`:
- **Public:** `10.0.0.0/27` (AZ A) and `10.0.0.64/27` (AZ B), routing `0.0.0.0/0` to the **Internet Gateway**.
- **Private:** `10.0.0.32/27` (AZ A) and `10.0.0.96/27` (AZ B), each routing egress through its **own AZ NAT Gateway**.

Because AWS reserves **5 IPs per subnet** (network, VPC router, DNS, future use, broadcast), each `/27` (32 addresses) yields **27 usable IPs**. Running **1 NAT Gateway per AZ** eliminates both a single point of failure and cross-AZ data transfer charges.

### Stack 03 — `server/`: Private EC2s, Bastionless SSM & Safe Automated Patching
The `server/` stack discovers VPC, private subnets, and the latest Debian AMI dynamically via **Data Sources** and instantiates the reusable `modules/ec2` module for **Control Plane** and **Worker** Auto Scaling Groups.

Key resilience controls built into `modules/ec2`:
- **Launch Template** with `disable_api_stop = true` and `disable_api_termination = true`.
- **Auto Scaling Group** with `instance_maintenance_policy` (`100%` min / `200%` max), preventing capacity drops during instance replacements.
- **Zero Port 22 / No Bastion Host:** `user_data` bootstraps `amazon-ssm-agent` with an IAM Instance Profile (`AmazonSSMManagedInstanceCore`), using outbound-only HTTPS (443) for `aws ssm start-session`—and later **SSM Port Forwarding (`6443`)** for `kube-apiserver`.
- **Custom Debian Patch Baseline (`ssm.patching.baseline.tf`):** Built with nested Terraform `dynamic` blocks, restricting installs to security patches (`approved_patches_enable_non_security = false`) with a quarantine delay (`approve_after_days`) to avoid Day-0 regressions, `max_concurrency = 1`, `max_errors = 0`, and least-privilege `s3:PutObject` audit logs in `logs-bucket-nsse`.

---

## 4. Actively Building Next: Stack 04 (`serverless/`) & Async Messaging

![Animated asynchronous messaging flow with SNS fan-out, SQS queues, idempotent consumers, and DLQ](/images/nsse/nsse-messaging-fanout.svg)

With the `serverless/` remote state scaffold in place, I'm working on the event-driven messaging and data layer. During peak events like **Black Friday**, forcing a shopper to wait synchronously for invoice PDF generation, email dispatch, and stock updates creates latency spikes and huge scaling bills.

The `OrderConfirmed` flow solves this via **Pub/Sub + Decoupled Queues**:
1. **Main API** confirms payment, publishes **1 event** to **Amazon SNS (`OrderConfirmedTopic`)**, and returns `200 OK` immediately.
2. **SNS Fan-Out (1:N)** delivers copies simultaneously to 3 independent **SQS** queues (`InvoiceQueue`, `EmailNotificationQueue` → **SES**, and `ProductStockQueue`).
3. **Consumer Idempotency:** Standard SQS can deliver duplicates or out-of-order messages (while FIFO trades throughput/cost for strict ordering), so consumers deduplicate safely by order ID.
4. **Dead Letter Queue (DLQ) + Redrive Policy:** Failing messages move to a DLQ for safe debugging; once fixed, Redrive replays them without losing orders.

---

## 5. Complete 7-Layer Roadmap

| Order | Layer | S3 Remote State | Scope | Status |
| :---: | :--- | :--- | :--- | :--- |
| **01** | `backend/` | `prod/main.tfstate` | S3 Remote Backend (`use_lockfile = true`), `STS AssumeRole` + `ExternalId` | ✅ Done |
| **02** | `network/` | `prod/network.tfstate` | `10.0.0.0/24` VPC, IGW, four `/27` subnets, 2 EIPs, 2 NAT Gateways, Route Tables | ✅ Done |
| **03** | `server/` | `prod/server.tfstate` | `modules/ec2`, Control Plane & Worker ASGs, IAM/SSM, **SSM Patch Manager** + S3 Logs | ✅ Done |
| **04** | `serverless/` | `prod/serverless.tfstate` | Scaffold ready; building **SQS/SNS/SES**, **Aurora**, **DocumentDB**, **Secrets Manager**, Lambdas | 🚧 In Progress |
| **05** | `site/` | `prod/site.tfstate` | Static frontend on **S3**, **CloudFront**, **WAF**, **ACM**, and **Route 53** | 📋 Planned |
| **06** | `observability/` | `prod/observability.tfstate` | **CloudWatch** dashboards, alarms, and Metrics Insights tied to Auto Scaling | 📋 Planned |
| **07** | `ansible/` | *(`aws_ec2` inventory)* | **Kubernetes (`kubeadm`)** bootstrap on private EC2s + **SSM Port Forwarding (`6443`)** | 📋 Planned |

---

## 6. Study Notebook (`notes/`)

Every architecture note and trade-off comparison lives in [`notes/`](https://github.com/guilermiii/nsse-iac/tree/main/notes):

| Study Note on GitHub | Topics Covered |
| :--- | :--- |
| [Terraform & Best Practices](https://github.com/guilermiii/nsse-iac/blob/main/notes/terraform.md) | S3 `use_lockfile` vs. DynamoDB, variables/secrets, network dependencies, TLS provider, `dynamic blocks` |
| [AWS Networking](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-network.md) | CIDR planning, AWS 5 reserved IPs per subnet, Multi-AZ, IGW vs. NAT Gateway |
| [AWS Compute (EC2, ASG & SSM)](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-compute.md) | AMIs, Launch Templates, `instance_maintenance_policy`, IAM Instance Profile, SSM |
| [SSM Patch Management](https://github.com/guilermiii/nsse-iac/blob/main/notes/patch-managing.md) | Custom Patch Baselines, approval delay, State Manager vs. Run Command, S3 logs |
| [AWS Storage](https://github.com/guilermiii/nsse-iac/blob/main/notes/storage.md) | Practical comparison of Instance Store, EBS (`gp3`/`io2`), EFS/FSx, and S3 |
| [AWS Messaging & Queues](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-messaging.md) | Black Friday decoupling, idempotency, DLQ + Redrive Policy, SQS vs. SNS vs. EventBridge vs. Kafka |
