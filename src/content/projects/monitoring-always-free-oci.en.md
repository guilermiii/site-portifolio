---
slug: monitoring-always-free-oci
lang: en
order: 3
title: OCI Always Free Monitor — Observability, FinOps & <3ms Caching with FastAPI + Redis
subtitle: Containerized dashboard for continuous OCI Always Free quota auditing, orphan resource detection, monthly burn-rate projections, Privacy Mode, and Kubernetes readiness.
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

Running workloads continuously on **Oracle Cloud Always Free** introduces subtle operational risks:
- **Orphaned resources:** Unattached Boot/Block Volumes left behind after terminating instances still count toward the 200 GB free quota; idle reserved public IPs can trigger alerts or charges.
- **Compute burn-rate:** Ampere A1 instances have monthly free ceilings (`3,000 OCPU-hours` and `18,000 GB-hours`).
- **API rate limits:** Frequent direct SDK calls risk hitting OCI's `3,000 req/min` threshold.

**OCI Always Free Monitor** centralizes inventory auditing, consumption forecasting, and API governance into a lightweight, observable stack.

---

## 2. Complete List of Resources Displayed in the Frontend

The **React 18 + Tailwind CSS** SPA surfaces every Always Free quota and risk indicator across global widgets and 3 contextual inventory tabs:

### Header & Governance Controls
- **OCI API Calls Widget:** Displays total SDK calls today (UTC), percentage of daily limit consumed, calls from the latest scan, and dynamic status badges (`safe < 70%`, `warning 70–90%`, `danger > 90%`).
- **On-Demand "Sync Now" Action:** Triggers an immediate cloud scan (restricted to authenticated admin sessions to protect API quotas).
- **Privacy Mode Indicator & Admin Login Modal:** Shows anonymization status and handles `HttpOnly` JWT admin authentication.

### Proactive Alerts & Monthly Forecasting
- **Orphan Volumes Alert (`OrphanAlert`):** Highlights unattached Boot/Block Volumes and calculates exact wasted GBs (excluding `TERMINATED` volumes to avoid false positives).
- **Orphan Reserved IP Alert (`OrphanIpAlert`):** Flags static reserved public IPs that are allocated but detached from any VNIC.
- **Burn-Rate Forecast Card (`BurnRateCard`):** Computes daily **Ampere A1 (ARM64)** usage and linearly projects end-of-month totals against **3,000 OCPU-hours** and **18,000 GB-hours**, warning before limits are exceeded.

### Full Resource Inventory by Tab (`ResourceInventory`)

| Frontend Tab | Monitored Resources | Always Free Quota / Displayed Details |
| :--- | :--- | :--- |
| **Summary & Disks** | **Ampere A1 Compute (ARM64)** | Combined allocation up to **4 OCPUs** and **24 GB RAM** + active instance count |
| **Summary & Disks** | **AMD Micro Compute (`E2.1.Micro`)** | Active instance count against the **2 simultaneous VMs** free limit |
| **Summary & Disks** | **Block & Boot Volumes (`VolumesTable`)** | Recursive scan across all compartments against **200 GB total**, showing status, size, and attachment state |
| **Summary & Disks** | **Object Storage Buckets** | Aggregated usage across **Standard (10 GB)** and **Archive / Infrequent (10 GB)** tiers |
| **Network & Connectivity** | **VCNs & Subnets** | Up to **2 free Virtual Cloud Networks** with IPv4/IPv6 subnet breakdown |
| **Network & Connectivity** | **Public IPs (Reserved & Ephemeral)** | **1 free Reserved Public IP** quota + ephemeral IP list + idle reserved IP warning |
| **Network & Connectivity** | **Load Balancers** | **1 Flexible Load Balancer (10 Mbps)** and **1 Network Load Balancer (NLB)** |
| **Network & Connectivity** | **OCI Bastion Service** | Up to **2 managed Bastion instances** for private administrative access |
| **Databases** | **Autonomous Databases** | Up to **2 autonomous instances** (**ATP, ADW, JSON, APEX**), up to **40 GB** combined storage, workload type, and lifecycle state (`AVAILABLE`, `STOPPED`, etc.) |

---

## 3. Stale-While-Revalidate Architecture (`< 3ms`)

Instead of calling slow cloud SDKs on every page load, the application decouples **collection** from **serving**:

1. **Async Background Worker (FastAPI):** Scans all active compartments every 10 minutes while counting every SDK request.
2. **Redis 7 In-Memory Store (`--save ""`):** Persists inventory snapshots and daily UTC OCI API call counters (48h defensive TTL).
3. **Sub-3ms Reads + Nginx Reverse Proxy:** REST endpoints (`/api/v1/*`) respond directly from Redis in **under 3ms**, while Nginx serves the React 18 bundle and proxies `/api/`, `/metrics`, and probes without CORS friction.

---

## 4. Security, Observability & Kubernetes Readiness

- **Privacy Mode & Admin Auth:** Public unauthenticated sessions automatically anonymize OCIDs, instances, volumes, VCNs, and public IPs. Admin access uses `HttpOnly` JWT cookies (`SameSite=Lax`, `Secure`), brute-force lockout, and adaptive Redis IP rate limiting.
- **Prometheus (`/metrics`):** Exports 20+ OCI business gauges (`oci_storage_orphan_wasted_gb`, `oci_compute_ampere_*`, `oci_network_unassigned_ips_count`, `oci_api_calls_today`) alongside HTTP traffic metrics.
- **Kubernetes Lifecycle Probes:** Dedicated `/livez`, `/readyz` (validates Redis + OCI config), and `/startupz` endpoints running as non-root `1000:1000` (Pod Security Restricted).
- **Quality:** **53 passing automated tests** (Pytest + HTTPX + full mocks) and typed Pydantic v2 OpenAPI docs at `/docs` and `/redoc`.
