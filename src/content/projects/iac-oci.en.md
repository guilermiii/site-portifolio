---
slug: iac-oci
lang: en
order: 2
title: IaC OCI — $0 Always Free ARM64 OKE Cluster with Keyless OIDC & WireGuard
subtitle: 100% declarative Oracle Cloud Always Free (2026) architecture featuring keyless OIDC CI/CD, zero-cost Load Balancer in an isolated state, and private NFSv4 storage.
category: Cloud & IaC • Oracle Cloud
readingTime: 5 min
date: 2026-12
repoUrl: https://github.com/guilermiii/iac-oci
repoLabel: iac-oci Repository
diagramUrl: https://raw.githubusercontent.com/guilermiii/iac-oci/main/assets/architecture-dark-2026.svg
diagramAlt: OCI Always Free 2026 architecture diagram with ARM64 OKE Basic Cluster, WireGuard VPN, private NFSv4, and OIDC GitOps
tags: Oracle Cloud OCI, OKE ARM64, Terraform, Keyless OIDC, WireGuard VPN, Ingress-Nginx, NFSv4
---

## 1. The Problem: Real Cloud Kubernetes at $0 Without Static Keys

Running a production-grade Kubernetes cluster strictly inside Oracle Cloud's **Always Free (2026)** tier requires careful engineering on three fronts:

1. **Preventing accidental billing:** Provisioning a Kubernetes `LoadBalancer` Service on OKE without explicit shape annotations defaults to a paid `100 Mbps` Load Balancer.
2. **Eliminating static CI/CD credentials:** Storing permanent `.pem` private keys in GitHub Actions Secrets increases security exposure.
3. **Private access & shared storage:** Keeping the Kubernetes API endpoint private while providing persistent storage without paying for managed File Storage.

---

## 2. Always Free Resource Budget ($0/month)

| Resource | Allocation | Always Free Limit | Cost |
| :--- | :--- | :--- | :--- |
| **OKE Control Plane** | `BASIC_CLUSTER` (private endpoint) | Free | **$0** |
| **ARM Compute (`A1.Flex`)** | 1 worker node × 2 OCPUs / 12 GB RAM | 2 OCPUs / 12 GB RAM | **$0** |
| **x86 Compute (`E2.1.Micro`)** | 1 `x86-vpn` instance (1/8 OCPU / 1 GB RAM) | 2 Micro instances | **$0** |
| **Block & Boot Volumes** | 50 GB (Worker) + 50 GB (`x86-vpn`) + 50 GB (NFS) = **150 GB** | 200 GB total | **$0** |
| **Load Balancer + Fixed IP** | NLB or Flexible 10 Mbps + 1 Reserved IP | 1 Always Free LB | **$0** |

---

## 3. Key Architectural Decisions

### 1. Federated Keyless CI/CD via OIDC Token Exchange
The GitHub Actions workflow (`.github/workflows/main.yaml`) uses **OpenID Connect (OIDC) Token Exchange** to mint short-lived UPST tokens (60-minute TTL) scoped to least-privilege IAM policies—eliminating static `.pem` keys completely.

### 2. State Isolation: Root OCI Infra vs. `k8s-addons/`
The reserved public IP lives in the root Terraform state (`terraform.tfstate`), while **`ingress-nginx`** is deployed through a dedicated `k8s-addons/` Terraform stack using `hashicorp/helm` and `terraform_remote_state`.

This allows GitHub Actions to run `terraform apply` on cloud infrastructure without needing a private tunnel to the OKE API, while enforcing zero-cost annotations for Network Load Balancer (L4 TCP Passthrough) or Flexible 10 Mbps LB.

### 3. Dual-Purpose `x86-vpn`: WireGuard Hub + Private NFSv4 Server
- **WireGuard P2P Hub (`10.200.0.0/24`):** Connects remote devices to the on-premise homelab with DuckDNS cron updates and strict P2P routing without exposing the internal VCN.
- **Private NFSv4 Server (50 GB):** Exports a paravirtualized 50 GB Block Volume strictly to the OKE private worker subnet (`10.0.2.0/24`), enforced by both OCI NSG rules and persistent `iptables` rules on TCP `2049`.

---

## 4. Results

- **Strictly $0 monthly cloud cost**, with 50 GB of free storage headroom remaining.
- **100% private administrative access** via OCI Bastion Service and automated SSH tunnel scripts (`./scripts/ssh-connect.sh`).
- **Keyless GitOps delivery** with native state locking in OCI Object Storage.
