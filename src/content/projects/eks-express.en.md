---
slug: eks-express
lang: en
order: 1
title: EKS Express & Estudo-AI — From Handcrafted Terraform to AI-Assisted Platform Engineering
subtitle: How I built a modular 2-stack Amazon EKS architecture from scratch (refactored with Antigravity) and expanded it into the estudo-ai case study with local Floci, ADRs, and Skills.
category: Cloud & IaC • AWS + AI Lab
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/eks-express
repoLabel: eks-express Repository
secondaryRepoUrl: https://github.com/guilermiii/estudo-ai
secondaryRepoLabel: estudo-ai Repository
diagramUrl: https://raw.githubusercontent.com/guilermiii/eks-express/main/docs/img/architecture.svg
diagramAlt: EKS Express architecture diagram featuring Multi-AZ VPC, Amazon EKS, Karpenter, WAFv2, and AMP/AMG
tags: AWS, Amazon EKS, Modular Terraform, Karpenter v1, AWS WAFv2, Floci, Antigravity CLI
---

## 1. Context: From Handcrafted HCL to an AI Engineering Case Study

This deep-dive connects **two complementary repositories** from my Cloud and Infrastructure as Code journey on AWS:

- **[`eks-express`](https://github.com/guilermiii/eks-express):** Built **by hand** (Multi-AZ networking, Amazon EKS, Karpenter, WAFv2, and managed observability). **Google Antigravity** was used strictly to assist in **refactoring the codebase into reusable Terraform modules**, cleanly separating pure modules (`modules/`) from environment compositions (`environments/prod/`).
- **[`estudo-ai`](https://github.com/guilermiii/estudo-ai):** Built as an **open case study** exploring how AI agents, **Rules**, **Skills**, and **MCP Servers** (AWS, Terraform, and GitHub) operate inside a real Platform Engineering workflow—including validating a 5-stack EKS platform **100% locally on Floci** without a paid AWS account.

---

## 2. `eks-express` Architecture (2 Isolated Stacks)

Following HashiCorp's official recommendation, the project isolates **core AWS infrastructure** from **in-cluster Kubernetes/Helm add-ons**:

| Stack (`environments/prod/`) | Remote State (`S3`) | Providers | Composed Modules |
| :--- | :--- | :--- | :--- |
| `01-foundation/` | `prod/foundation.tfstate` | `aws` | `modules/network`, `modules/eks`, `modules/security-waf` |
| `02-platform/` | `prod/platform.tfstate` | `aws`, `helm`, `kubernetes`, `kubectl` | `modules/eks-addons`, `modules/karpenter`, `modules/monitoring` |

### Why 2 stacks instead of a monolithic state?
Placing `aws_eks_cluster` alongside `kubernetes` and `helm` providers in the same state causes initialization failures during `terraform plan` before the cluster exists. Splitting into `01-foundation` and `02-platform` removes that coupling, completes full deployment in **2 Terraform runs**, and uses **native S3 State Locking (`use_lockfile = true`)** without legacy DynamoDB tables.

### Core Components
- **Multi-AZ Networking (`modules/network`):** `10.0.0.0/24` VPC with public, private EKS, and private observability subnets provisioned via `for_each` and per-AZ NAT Gateways.
- **Autoscaling (`modules/karpenter`):** Karpenter v1 via Helm OCI (CRDs + Controller), `EC2NodeClass`, and `NodePool`.
- **Edge Security (`modules/security-waf`):** AWS WAFv2 Web ACL with geo-blocking, AWS Managed Rules, and structured JSON `403` responses.
- **DNS & Observability (`modules/eks-addons` & `modules/monitoring`):** AWS Load Balancer Controller, External DNS (Cloudflare), Node Exporter, Amazon Managed Prometheus (AMP), and Amazon Managed Grafana (AMG).

---

## 3. Correlating with `estudo-ai` (Case Study & Local Validation)

While `eks-express` solidified my hands-on modular Terraform skills, **`estudo-ai`** investigated how to standardize Architecture Decision Records (ADRs), GitFlow governance, and local infrastructure testing with AI agents:

| Aspect | `eks-express` | `estudo-ai` |
| :--- | :--- | :--- |
| **Goal** | Production-oriented modular AWS EKS IaC | AI-Assisted Platform Engineering Lab & Local Validation |
| **AI Role** | Refactoring handcrafted code into clean modules | Full study of Rules, Skills, ADRs, and MCPs in Antigravity CLI |
| **Terraform Stacks** | 2 stacks (`01-foundation`, `02-platform`) | 5 stacks (`01-networking` to `05-observability`) guided by `ADR-001` |
| **Execution** | Real AWS (Terraform `>= 1.11`, EKS `1.35`) | 100% local & free via **Floci** (AWS/GCP/OCI emulator) |

### Highlights from `estudo-ai`
1. **ADR-001 + 5 Decoupled Stacks:** Networking across 3 AZs, Edge Security (Route 53, ACM, WAFv2), EKS 1.36 + ECR, Add-ons (Spot Interruption SQS/EventBridge + Helm), and Observability (AMP/AMG).
2. **Local Floci Workflow:** Runs `terraform init/apply`, creates S3 state buckets, generates `kubeconfig`, and verifies `kubectl get pods -A` locally in Docker at zero cloud cost.
3. **Agent Guardrails (`.agents/`):** Strict rules for GitFlow + CI gates, Terraform naming conventions, Kubernetes manifest security, and reusable skills for Floci, multi-arch Docker builds, Trivy scanning, and SBOM/SLSA provenance.

### MCP Server Integration (Example: `terraform-mcp-server`)
In `estudo-ai`, agents consume live provider documentation and tooling via MCP Servers (`aws-mcp`, `github`, and containerized `terraform`):

```json
{
  "terraform": {
    "disabled": false,
    "command": "docker",
    "args": ["run", "-i", "--rm", "hashicorp/terraform-mcp-server:1.5.0"]
  }
}
```

---

## 4. Key Takeaways

- **Building by hand first pays off:** writing `eks-express` manually gave me deep understanding of IAM boundaries, routing, and state dependencies—making it much safer to guide and audit modular refactoring afterward.
- **AI works best with explicit guardrails:** `estudo-ai` proved that clear Rules, Skills, and ADRs turn AI assistants into reliable engineering multipliers instead of unpredictable code generators.
