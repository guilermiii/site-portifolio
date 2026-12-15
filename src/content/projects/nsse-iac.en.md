---
slug: nsse-iac
lang: en
order: 4
title: NSSE IaC — Building an AWS E-commerce Infrastructure From Scratch
subtitle: An active work-in-progress handcrafted in Terraform (> 1.11): from Multi-AZ networking and automated SSM patching toward messaging, managed databases, and a kubeadm Kubernetes cluster.
category: Cloud & IaC • AWS (In Progress)
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/nsse-iac
repoLabel: nsse-iac Repository
diagramUrl: https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-target-architecture.svg
diagramAlt: Target end-to-end AWS architecture for the NSSE e-commerce platform
tags: AWS, Terraform > 1.11, AWS SSM, Patch Management, S3 Lockfile, SQS/SNS, Ansible kubeadm
---

## 1. About the Project (and Why I'm Writing It By Hand)

**NSSE (Not-So-Simple E-commerce)** is an **ongoing hands-on build**. Every Terraform file, module, and Shell script is being written manually as I progress through each architectural layer—incorporating modern practices along the way, such as native S3 state locking (`use_lockfile = true` in Terraform `> 1.11`, removing the need for legacy DynamoDB lock tables) and AWS Provider `~> 6.0`.

Rather than pretending everything is already finished, this page tracks the real progression from base AWS networking to a full e-commerce platform running on an **Ansible-bootstrapped Kubernetes (`kubeadm`) cluster**.

---

## 2. Where It's Heading: Target End-to-End Architecture

The diagram at the top represents the final architecture across **5 core flows**:

1. **DNS & Edge Security:** **Route 53** routing into **CloudFront**, protected by **AWS WAF** and **ACM** TLS certificates.
2. **Static & Dynamic Traffic:** CloudFront serves the static frontend from a private **S3** bucket while forwarding API traffic to **Elastic Load Balancing (ELB)**.
3. **Compute & Kubernetes (`kubeadm`):** ELB balances traffic across private **EC2** Auto Scaling Groups (monitored with **CloudWatch + Metrics Insights**), where **Ansible** (using `aws_ec2` dynamic inventory) bootstraps the Kubernetes cluster.
4. **Workloads & Registry:** Cluster nodes pull microservice images (`Main API`, `InvoiceGenerator`, `Notificator`) from **Amazon ECR**.
5. **Data & Asynchronous Messaging:** **Aurora** (relational), **DocumentDB** (MongoDB-compatible), **Secrets Manager**, **S3** (invoices/logs), and an event-driven checkout flow using **SNS** fan-out (`OrderConfirmedTopic`) into **SQS** queues (`InvoiceQueue`, `EmailNotificationQueue`, `ProductStockQueue`) with **DLQs** and **SES** transactional email.

---

## 3. Current Progress: Transparent 7-Layer Roadmap

Each layer keeps its own isolated remote `.tfstate` in S3 to limit blast radius across domains:

| Order | Layer | S3 Remote State | Scope | Status |
| :---: | :--- | :--- | :--- | :--- |
| **01** | `backend/` | `prod/main.tfstate` | S3 Remote Backend (`use_lockfile = true`), `STS AssumeRole` with `ExternalId`, and `default_tags` | ✅ Done |
| **02** | `network/` | `prod/network.tfstate` | `10.0.0.0/24` VPC, IGW, 2 public + 2 private subnets (`us-east-1a/b`), EIPs, 2 NAT Gateways, and Route Tables | ✅ Done |
| **03** | `server/` | `prod/server.tfstate` | Reusable `modules/ec2` (Launch Template + Control Plane/Worker ASGs), IAM Profile, Security Groups, and **SSM Patch Manager** + S3 audit logs | ✅ Done |
| **04** | `serverless/` | `prod/serverless.tfstate` | Backend scaffold ready; actively building messaging (**SQS/SNS/SES**), **Aurora**, **DocumentDB**, **Secrets Manager**, and Lambdas | 🚧 In Progress |
| **05** | `site/` | `prod/site.tfstate` | Static frontend hosting on **S3**, **CloudFront**, **WAF**, **ACM**, and **Route 53** | 📋 Planned |
| **06** | `observability/` | `prod/observability.tfstate` | **CloudWatch** dashboards, alarms, and Metrics Insights tied to Auto Scaling | 📋 Planned |
| **07** | `ansible/` | *(`aws_ec2` dynamic inventory)* | **Kubernetes (`kubeadm`)** bootstrap on private EC2 nodes + `kube-apiserver` access via **SSM Port Forwarding (`6443`)** | 📋 Planned |

---

## 4. Engineering Takeaways So Far

### Bastionless Zero-Trust: No Port 22, No Public IPs
In `server/`, no EC2 instance has a public IP or open SSH port 22. Remote shell access runs entirely through **AWS SSM Session Manager** over outbound HTTPS (443) via `amazon-ssm-agent`, eliminating `.pem` key sprawl and public Bastion Hosts.

### Automated Patching Without "Day 0" Breakage
Using nested Terraform `dynamic` blocks (`ssm.patching.baseline.tf`), the Debian fleet runs a custom Patch Baseline limited to security updates with a quarantine delay (`approve_after_days`) so faulty Day-0 packages don't break production. Execution is capped at `max_concurrency = 1` and `max_errors = 0`, shipping audit logs to `logs-bucket-nsse` under a strict `s3:PutObject` Bucket Policy scoped solely to the instance IAM role.

### Why Async Messaging Comes Next (`serverless/`)
During traffic spikes like Black Friday, making a customer wait synchronously for invoice generation, stock updates, and email delivery hurts both UX and infrastructure cost. The `serverless/` layer I'm currently working on decouples those workflows with **SNS fan-out**, **SQS queues**, and **Dead Letter Queues (DLQ)** with a Redrive Policy—keeping consumer idempotency front and center to handle duplicates or out-of-order deliveries safely.

---

## 5. Study Notebook (`notes/`)

As I build each layer, I keep my own technical notes and trade-off comparisons in [`notes/`](https://github.com/guilermiii/nsse-iac/tree/main/notes):

| Study Note on GitHub | Topics Covered |
| :--- | :--- |
| [Terraform & Best Practices](https://github.com/guilermiii/nsse-iac/blob/main/notes/terraform.md) | S3 `use_lockfile` vs. DynamoDB, variables/secrets, network dependencies, TLS provider, and `dynamic blocks` |
| [AWS Networking](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-network.md) | CIDR planning, AWS 5 reserved IPs per subnet, Multi-AZ, IGW vs. NAT Gateway |
| [AWS Compute (EC2, ASG & SSM)](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-compute.md) | AMIs, Launch Templates, `instance_maintenance_policy`, IAM Instance Profile, and SSM |
| [SSM Patch Management](https://github.com/guilermiii/nsse-iac/blob/main/notes/patch-managing.md) | Custom Patch Baselines, approval delay, State Manager vs. Run Command, and S3 logs |
| [AWS Storage](https://github.com/guilermiii/nsse-iac/blob/main/notes/storage.md) | Practical comparison of Instance Store, EBS (`gp3`/`io2`), EFS/FSx, and S3 |
| [AWS Messaging & Queues](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-messaging.md) | Traffic-spike decoupling, idempotency, DLQ + Redrive Policy, and SQS vs. SNS vs. EventBridge vs. Kafka |
