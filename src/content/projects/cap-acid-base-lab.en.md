---
slug: cap-acid-base-lab
lang: en
order: 5
title: CAP Theorem, ACID & BASE Study — FlashSale Chaos + Mini Ledger
subtitle: Two complementary hands-on labs built with Java 25, PostgreSQL 16, Redis, and Toxiproxy demonstrating strong consistency (CP/ACID), deterministic deadlock prevention, and eventual availability (AP/BASE) under live network faults.
category: Distributed Systems & SRE
readingTime: 7 min
date: 2026-12
repoUrl: https://github.com/guilermiii/lab-CAP-flash-sale-chaos
repoLabel: FlashSale Chaos (CAP)
secondaryRepoUrl: https://github.com/guilermiii/ACID-lab-mini-ledger
secondaryRepoLabel: Mini Ledger (ACID)
diagramUrl: /images/cap-acid-base-architecture.svg
diagramAlt: Architecture diagram for the CAP Theorem, ACID & BASE Study featuring Java 25, Toxiproxy, PostgreSQL 16 (CP/ACID), and Redis (AP/BASE)
tags: CAP Theorem, ACID & BASE, Chaos Engineering, PostgreSQL 16, Redis, Toxiproxy, Java 25
---

## 1. Why Combine FlashSale Chaos (CAP) and Mini Ledger (ACID)?

In textbooks, the **CAP Theorem** and the contrast between **ACID** and **BASE** often stay abstract. In real-world Site Reliability Engineering (SRE), these trade-offs directly determine whether a platform leaks money, oversells inventory, or stalls during concurrency spikes and network partitions.

This study unites **two complementary Docker Compose labs** built with **Java 25 (Virtual Threads)**, **Spring Boot**, **PostgreSQL 16**, **Redis**, and **Toxiproxy**:

1. **FlashSale Chaos Lab (CP vs. AP under Chaos):** simulates a high-traffic flash sale subjected to live latency and network partitions injected via **Toxiproxy**, contrasting the critical checkout path (**CP / ACID**) against a cached catalog showcase (**AP / BASE**).
2. **Mini Ledger Core Banking (ACID & Zero Deadlock):** implements an immutable **append-only** double-entry banking engine using integer cents (`BIGINT`), atomic `Idempotency-Key` persistence, and deterministic deadlock prevention under extreme concurrency.

---

## 2. Empirical Trade-off: CP/ACID vs. AP/BASE

| Dimension | Critical Checkout / Transfer Path (CP • ACID) | FlashSale Cached Showcase (AP • BASE) |
| :--- | :--- | :--- |
| **Data Engine** | PostgreSQL 16 | Redis (in-memory read path) |
| **Behavior under Partition (P)** | **Strong Consistency (C)** — fails fast with `HTTP 503` (RFC 7807) | **Continuous Availability (A)** — keeps serving in `< 15ms` |
| **Concurrency Strategy** | Pessimistic `SELECT ... FOR UPDATE` with deterministic ordering | Lock-free reads with live divergence tracking (`Drift Δ`) |
| **Risk Mitigated** | Zero double-spending, zero overselling, zero deadlocks | Prevents total storefront downtime when the database degrades |

---

## 3. Key Engineering Decisions

### 3.1. Deterministic Deadlock Prevention (Ordered Lock Acquisition)
When concurrent transfers target the same pair of wallets in opposite directions (`A -> B` and `B -> A`), acquiring row locks in request order causes a classic circular wait **deadlock**.

The **Mini Ledger** eliminates circular waits deterministically by always sorting wallet identifiers in ascending order before acquiring `PESSIMISTIC_WRITE` locks:

```sql
-- Always acquire row locks in ascending ID order (wallet_id ASC)
-- Eliminates circular wait cycles across concurrent transactions
SELECT id, balance_cents
FROM wallets
WHERE id IN (:sourceId, :targetId)
ORDER BY id ASC
FOR UPDATE;
```

### 3.2. Immutable Append-Only Ledger & Integer Cents (`BIGINT`)
To eliminate floating-point rounding drift and keep a complete financial audit trail:
- Every monetary value is stored and processed as **integer cents (`BIGINT`)**.
- Each transfer appends paired debit/credit rows to `ledger_entries` with no `UPDATE` or `DELETE`, guaranteeing strict algebraic zero-sum integrity (`Σ = 0`).
- The `Idempotency-Key` is committed **in the exact same database transaction** as the ledger entry so HTTP retries after network timeouts never double-charge.

### 3.3. Controlled Fault Injection with Toxiproxy & Live `Drift Δ`
In **FlashSale Chaos**, traffic between Spring Boot and the data tier flows through **Toxiproxy**, allowing reproducible fault drills without killing containers manually:

```bash
# Inject 2.5s latency + jitter on the PostgreSQL link
toxiproxy-cli toxic add -t latency -a latency=2500 -a jitter=400 pg_proxy

# Simulate a network partition (P) isolating the transactional database
toxiproxy-cli toggle pg_proxy
```

During a partition:
- `POST /checkout` (CP) fails fast with structured **RFC 7807 (`503 Service Unavailable`)** errors, preserving stock integrity.
- `GET /catalog` (AP) keeps serving in **under 15 ms** from Redis while tracking real-time **`Drift Δ`** (`PostgreSQL_Stock - Redis_Stock`) until convergence after healing.

---

## 4. Observability, Testing & Results

- **30/30 passing automated tests (JUnit 5):** validate extreme concurrency with **Java 25 Virtual Threads**, HTTP retry idempotency, ledger reconciliation, and zero deadlocks.
- **Zero double-spending & zero overselling:** verified under concurrent bursts against the same wallet and inventory item.
- **Production & Kubernetes ready:** native **Micrometer / Prometheus** telemetry (`/actuator/prometheus`), health probes (`/livez`, `/readyz`), and 1-command reproducibility via **Docker Compose**.
