---
slug: monitoring-always-free-oci
lang: en
order: 3
title: OCI Always Free Monitor — Observability, FinOps & <3ms Caching with FastAPI + Redis
subtitle: Containerized dashboard for continuous OCI Always Free quota auditing, orphan resource detection, monthly burn-rate projections, Privacy Mode, and Kubernetes readiness.
category: Observability & FinOps
readingTime: 5 min
date: 2026-12
repoUrl: https://github.com/guilermiii/monitoring-always-free-oci
repoLabel: monitoring-always-free-oci Repository
tags: FastAPI, React 18, Redis 7, Prometheus, Kubernetes Probes, Docker Compose, FinOps
---

## 1. The Problem: Preventing Unexpected Cloud Billing & API Throttling

Running workloads continuously on **Oracle Cloud Always Free** introduces subtle operational risks:
- **Orphaned resources:** Unattached Boot/Block Volumes left behind after terminating instances still count toward the 200 GB free quota; idle reserved public IPs can trigger alerts or charges.
- **Compute burn-rate:** Ampere A1 instances have monthly free ceilings (`3,000 OCPU-hours` and `18,000 GB-hours`).
- **API rate limits:** Frequent direct SDK calls risk hitting OCI's `3,000 req/min` threshold.

**OCI Always Free Monitor** centralizes inventory auditing, consumption forecasting, and API governance into a lightweight, observable stack.

---

## 2. Stale-While-Revalidate Architecture (`< 3ms`)

Instead of hitting slow cloud SDKs on every browser request, the system decouples **collection** from **serving**:

1. **Async Background Worker (FastAPI):** Recursively scans all active compartments every 10 minutes across Compute (ARM + AMD Micro), Block/Boot Volumes, Object Storage, VCNs, Public IPs, Load Balancers, Bastions, and Autonomous Databases.
2. **Redis 7 Cache & API Quota Tracking:** Stores inventory snapshots and tracks daily UTC OCI API calls (48h defensive TTL) with dynamic status badges (`safe < 70%`, `warning 70–90%`, `danger > 90%`).
3. **Sub-3ms Reads + Nginx Reverse Proxy:** REST endpoints (`/api/v1/*`) serve directly from Redis memory in **under 3ms**, while Nginx serves the React 18 SPA and proxies `/api/`, `/metrics`, and probes without CORS friction.

---

## 3. Security, Privacy Mode & Kubernetes Readiness

### Portfolio Privacy Mode & Admin Auth
- For unauthenticated public visitors, the backend **automatically anonymizes** OCIDs, instance names, volumes, VCNs, and public IPs—allowing live portfolio demos without exposing tenancy internals.
- On-demand refreshes are restricted to an authenticated admin session using **`HttpOnly` JWT cookies** (`SameSite=Lax`, `Secure`), brute-force lockout, and adaptive IP rate limiting backed by Redis.

### Native Observability & Lifecycle Probes
- **Prometheus (`/metrics`):** Exports Python runtime metrics, HTTP traffic, and custom OCI business gauges via `prometheus-client`.
- **Kubernetes Probes:** Dedicated `/livez`, `/readyz`, and `/startupz` endpoints returning semantic `200`/`503` status codes.
- **Fully Typed OpenAPI:** Pydantic v2 schemas exposed automatically at `/docs` and `/redoc`.

---

## 4. Quality & Results

- **53 passing automated backend tests** (Pytest) covering collectors, privacy anonymization, authentication, and observability endpoints.
- **Accurate waste detection:** Filters out `TERMINATED` volumes to prevent false positives while highlighting exact wasted GBs and idle reserved IPs.
- **Linear burn-rate projection:** Extrapolates daily consumption through the end of the billing cycle to flag quota risks early.
