---
slug: cap-acid-base-lab
lang: pt
order: 5
title: Estudo Teorema CAP, ACID & BASE — FlashSale Chaos + Mini Ledger
subtitle: Dois laboratórios complementares em Java 25, PostgreSQL 16, Redis e Toxiproxy demonstrando na prática consistência forte (CP/ACID), prevenção determinística de deadlocks e disponibilidade eventual (AP/BASE) sob falhas reais de rede.
category: Sistemas Distribuídos & SRE
readingTime: 7 min
date: 2026-12
repoUrl: https://github.com/guilermiii/lab-CAP-flash-sale-chaos
repoLabel: FlashSale Chaos (CAP)
secondaryRepoUrl: https://github.com/guilermiii/ACID-lab-mini-ledger
secondaryRepoLabel: Mini Ledger (ACID)
diagramUrl: /images/cap-acid-base-architecture.svg
diagramAlt: Diagrama de arquitetura do Estudo Teorema CAP, ACID & BASE com Java 25, Toxiproxy, PostgreSQL 16 (CP/ACID) e Redis (AP/BASE)
tags: CAP Theorem, ACID & BASE, Chaos Engineering, PostgreSQL 16, Redis, Toxiproxy, Java 25
---

## 1. Por Que Unir FlashSale Chaos (CAP) e Mini Ledger (ACID)?

Na teoria, o **Teorema CAP** e o contraste entre **ACID** e **BASE** costumam aparecer como conceitos abstratos de entrevista. Na prática de engenharia de confiabilidade (SRE), eles definem diretamente se um sistema perde dinheiro, gera venda duplicada ou trava sob picos de concorrência e partições de rede.

Este estudo reúne **dois laboratórios práticos complementares** executáveis via Docker Compose com **Java 25 (Virtual Threads)**, **Spring Boot**, **PostgreSQL 16**, **Redis** e **Toxiproxy**:

1. **FlashSale Chaos Lab (CP vs. AP sob Caos):** simula uma liquidação relâmpago submetida a latência artificial e partições de rede injetadas em tempo real pelo **Toxiproxy**, comparando lado a lado o comportamento do checkout (**CP / ACID**) contra a vitrine em cache (**AP / BASE**).
2. **Mini Ledger Core Banking (ACID & Zero Deadlock):** implementa um motor contábil bancário com partidas dobradas em tabela **append-only**, precisão monetária em centavos inteiros (`BIGINT`), `Idempotency-Key` atômica e prevenção determinística de deadlocks sob alta concorrência.

---

## 2. Trade-off Empírico: CP/ACID vs. AP/BASE

| Dimensão | Fluxo Crítico de Compra / Transferência (CP • ACID) | Vitrine FlashSale em Cache (AP • BASE) |
| :--- | :--- | :--- |
| **Motor de Dados** | PostgreSQL 16 | Redis (leitura exclusiva em memória) |
| **Prioridade sob Partição (P)** | **Consistência forte (C)** — recusa escrita com `HTTP 503` (RFC 7807) | **Disponibilidade contínua (A)** — segue respondendo em `< 15ms` |
| **Controle de Concorrência** | Lock pessimista `SELECT ... FOR UPDATE` + ordenação determinística | Leitura lock-free com medição contínua de divergência (`Drift Δ`) |
| **Risco Mitigado** | Zero venda dupla, zero saldo negativo, zero deadlock | Evita indisponibilidade total da navegação quando o banco oscila |

---

## 3. Decisões Técnicas de Engenharia

### 3.1. Prevenção Determinística de Deadlocks (Ordenação de Locks)
Quando duas transferências simultâneas disputam as mesmas carteiras em sentidos opostos (`A -> B` e `B -> A`), adquirir locks na ordem em que os IDs chegam na requisição gera **deadlock clássico**.

A solução determinística adotada no **Mini Ledger** é sempre ordenar os identificadores antes de solicitar o `PESSIMISTIC_WRITE` no PostgreSQL:

```sql
-- Sempre adquire os locks em ordem ascendente (wallet_id ASC)
-- Elimina ciclos de espera circular entre transações concorrentes
SELECT id, balance_cents
FROM wallets
WHERE id IN (:sourceId, :targetId)
ORDER BY id ASC
FOR UPDATE;
```

### 3.2. Contabilidade Imutável (Append-Only) e Centavos Inteiros (`BIGINT`)
Para evitar erro de ponto flutuante (`float`/`double`) e preservar trilha de auditoria financeira completa:
- Todo valor monetário trafega e é armazenado em **centavos inteiros (`BIGINT`)**.
- Cada movimentação grava duas linhas imutáveis em `ledger_entries` (débito e crédito) sem `UPDATE` ou `DELETE`, garantindo soma algébrica rigorosamente zero (`Σ = 0`).
- A chave `Idempotency-Key` é persistida **na mesma transação SQL** do lançamento contábil — retentativas HTTP causadas por timeout de rede nunca duplicam a cobrança.

### 3.3. Injeção de Falhas Controladas com Toxiproxy & Medição de `Drift Δ`
No **FlashSale Chaos**, todo tráfego entre a API Spring Boot e as camadas de dados passa pelo proxy de caos **Toxiproxy**, permitindo acionar cenários reproduzíveis sem derrubar containers manualmente:

```bash
# Injeta latência de 2.5s + jitter no link do PostgreSQL
toxiproxy-cli toxic add -t latency -a latency=2500 -a jitter=400 pg_proxy

# Simula partição de rede (P) isolando o banco transacional
toxiproxy-cli toggle pg_proxy
```

Durante a partição:
- O endpoint `POST /checkout` (CP) falha rápido com resposta estruturada **RFC 7807 (`503 Service Unavailable`)**, protegendo o estoque real.
- O endpoint `GET /catalog` (AP) continua atendendo em **menos de 15 ms** a partir do Redis, expondo em tempo real a métrica **`Drift Δ`** (`Estoque_PostgreSQL - Estoque_Redis`) até a reconciliação pós-recuperação.

---

## 4. Observabilidade, Testes & Resultados

- **30/30 testes automatizados (JUnit 5):** validam alta concorrência com **Java 25 Virtual Threads**, idempotência sob retentativas simultâneas, reconciliação contábil e ausência total de deadlocks.
- **Zero double-spending e zero overselling:** validado sob rajadas concorrentes contra o mesmo saldo e o mesmo item de estoque.
- **Pronto para produção & Kubernetes:** telemetria nativa via **Micrometer / Prometheus** (`/actuator/prometheus`), endpoints de saúde (`/livez` e `/readyz`) e stack 100% reproduzível via **Docker Compose**.
