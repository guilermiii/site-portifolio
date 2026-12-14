---
slug: monitoring-always-free-oci
lang: en
order: 3
title: OCI Always Free Monitor — Observability, FinOps & <3ms Caching with FastAPI + Redis
subtitle: Containerized dashboard for continuous auditing of all 19 OCI Always Free (2026) resources, orphan detection, monthly burn-rate forecasting, Privacy Mode, and Kubernetes readiness.
category: Observability & FinOps
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/monitoring-always-free-oci
repoLabel: monitoring-always-free-oci Repository
diagramUrl: /images/monitoring-always-free-oci-architecture.svg
diagramAlt: Animated architecture diagram of OCI Always Free Monitor showing React 18, Nginx, FastAPI, Redis 7, Prometheus, Kubernetes Probes, and Oracle Cloud APIs
tags: FastAPI, React 18, Redis 7, Prometheus, Kubernetes Probes, Docker Compose, FinOps
---

## 1. The Problem: Preventing Unexpected Cloud Billing & API Throttling

Running workloads continuously on **Oracle Cloud Always Free (2026)** introduces subtle operational risks:
- **Orphaned resources:** Unattached Boot/Block Volumes left behind after terminating instances still consume the `200 GB` free quota; idle reserved public IPs can trigger unexpected charges.
- **Monthly burn-rate:** Ampere A1 instances (2 OCPUs / 12 GB under the 2026 quota) have a `1,500 OCPU-hours/month` ceiling, and outbound egress is capped at `10 TB/month`.
- **API rate limits:** Frequent direct SDK calls risk exhausting API quotas.

**OCI Always Free Monitor** centralizes inventory auditing, forecasting, and governance across all **19 Always Free resources** in a lightweight, observable stack.

---

## 2. All 19 Resources Displayed in the Frontend (2026 Standard)

The **React 18 + Tailwind CSS** SPA opens with a dual-access screen (**Admin Login** vs **Portfolio Privacy Mode**), a top header with **Daily OCI API Quota (UTC)**, a **Monthly Burn-Rate Card** for Ampere OCPU-hours (`1,500h/mo`) and Outbound Egress (`10 TB/mo`), proactive orphan alerts, and a **9-tab Full Resource Catalog** with live search and status filters (*All*, *Provisioned*, *Unprovisioned*):

| Category | Resource Displayed in Frontend | Free Tier Limit (Always Free 2026) |
| :--- | :--- | :--- |
| **Compute** | **ARM Compute (Ampere A1 Flex)** | **2.0 OCPUs / 12.0 GB RAM** (`1,500 OCPU-h/mo`) |
| **Compute** | **x86 Compute (AMD E2.1.Micro)** | **2 instances** (`1/8 OCPU / 1 GB` each) |
| **Kubernetes** | **OKE Kubernetes Control Plane (Basic)** | Free `BASIC_CLUSTER` control plane (`$0`) |
| **Kubernetes** | **Container Registry (OCIR)** | **500 MB** free Docker/OCI image storage |
| **Storage** | **Block & Boot Volumes** | **200 GB** combined (Balanced 10 VPU) + orphan volume detector |
| **Storage** | **Volume Backups (Boot & Block)** | Up to **5 free backups** (manual or scheduled snapshots) |
| **Storage** | **Object Storage (Buckets)** | **20 GB** combined (Standard + Infrequent + Archive) |
| **Networking** | **VCNs & Gateways** | Up to **2 VCNs** + Subnets + IGW / NAT / Service Gateway |
| **Networking** | **Public IPs (Reserved & Ephemeral)** | **1 free Reserved Public IP** + ephemerals + idle IP alert |
| **Networking** | **Load Balancers (Flexible + NLB)** | **1 Flexible LB (10 Mbps)** + **1 Network LB (NLB)** |
| **Networking** | **OCI Bastion Service** | Up to **2 free Bastions** (`3h TTL`, SSH / K8s tunnel) |
| **Networking** | **Site-to-Site VPN (IPsec)** | Up to **50 free managed IPsec connections** |
| **Networking** | **Outbound Egress Traffic** | **10.0 TB / month** free in home region |
| **Databases** | **Oracle Autonomous Database (ATP/ADW/JSON/APEX)** | **2 databases** / **40 GB** total (1 OCPU each) |
| **Databases** | **Oracle NoSQL Database** | **3 tables** (`25 GB/table` • `133M ops/mo`) |
| **Databases** | **MySQL HeatWave (`MySQL.Free`)** | **1 instance** (`50 GB` storage + `50 GB` backup) |
| **Security & Extras** | **OCI Vault (KMS Keys & Secrets)** | **20 HSM keys** + **150 secrets** (ideal for OKE ESO) |
| **Security & Extras** | **OCI Certificates (CAs & Certs)** | Up to **5 private CAs** + **150 TLS certificates** |
| **Security & Extras** | **Monitoring Alarms & Notifications (ONS)** | **500M datapoints** + **1M HTTPS** / **1,000 emails/mo** |

---

## 3. Stale-While-Revalidate Architecture (`< 3ms`)

Instead of calling slow cloud SDKs on every browser load, the system decouples **collection** from **serving**:

1. **Async Background Worker (FastAPI):** Recursively scans all active compartments every 10 minutes while counting every SDK call.
2. **Redis 7 In-Memory Store (`--save ""`):** Stores inventory snapshots and daily UTC OCI API call counters (48h defensive TTL).
3. **Sub-3ms Reads + Nginx Reverse Proxy:** REST endpoints (`/api/v1/*`) respond directly from Redis in **under 3ms**, while Nginx serves the React 18 SPA and proxies `/api/`, `/metrics`, and probes cleanly.

---

## 4. Security, Observability & Kubernetes Readiness

- **Privacy Mode & Admin Auth:** Public sessions automatically obfuscate OCIDs, names, volumes, VCNs, and public IPs. Admin login uses `HttpOnly` JWT cookies (`SameSite=Lax`, `Secure`), `bcrypt` hashing, brute-force lockout, and adaptive Redis IP rate limiting.
- **Prometheus (`/metrics`):** Exports 20+ OCI business gauges alongside HTTP traffic counters and latency histograms.
- **Kubernetes Lifecycle Probes:** Dedicated `/livez`, `/readyz` (verifies Redis + OCI config), and `/startupz` endpoints running as non-root `1000:1000` (Pod Security Restricted).
- **Quality:** **53 passing automated tests** (Pytest + HTTPX + full mocks) and typed Pydantic v2 OpenAPI docs at `/docs` and `/redoc`.
