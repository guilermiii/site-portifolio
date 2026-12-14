---
slug: monitoring-always-free-oci
lang: pt
order: 3
title: OCI Always Free Monitor — Observabilidade, FinOps e Cache < 3ms em FastAPI + Redis
subtitle: Dashboard conteinerizado para auditoria contínua de cotas OCI Always Free, detecção de recursos órfãos, burn-rate mensal, Privacy Mode e prontidão nativa para Kubernetes.
category: Observabilidade & FinOps
readingTime: 5 min
date: 2026-12
repoUrl: https://github.com/guilermiii/monitoring-always-free-oci
repoLabel: Repositório monitoring-always-free-oci
tags: FastAPI, React 18, Redis 7, Prometheus, Kubernetes Probes, Docker Compose, FinOps
---

## 1. O Problema: Evitar Cobranças Acidentais e Throttling na OCI

Usar a **Oracle Cloud Always Free** de forma contínua em laboratórios e projetos pessoais traz riscos silenciosos:
- **Recursos órfãos:** Boot Volumes ou Block Volumes desvinculados após destruir uma VM continuam consumindo a cota gratuita de 200 GB; IPs públicos reservados ociosos geram alertas ou cobrança.
- **Burn-rate de Compute:** Instâncias Ampere A1 têm limites mensais de `3.000 OCPU-horas` e `18.000 GB-horas`.
- **Cota de API:** Varreduras frequentes demais nos SDKs da OCI podem atingir o limite de `3.000 req/min`.

O **OCI Always Free Monitor** resolve esse cenário centralizando inventário, projeção de consumo e governança em uma aplicação leve e observável.

---

## 2. Arquitetura Stale-While-Revalidate (`< 3ms`)

Em vez de consultar os SDKs lentos da OCI a cada carregamento de página, o sistema desacopla completamente a **coleta** da **leitura**:

1. **Background Worker Assíncrono (FastAPI):** Executa varreduras recursivas em todos os compartimentos da tenancy a cada 10 minutos, coletando Compute (ARM + AMD Micro), Block/Boot Volumes, Object Storage, VCNs, IPs públicos, Load Balancers, Bastions e Autonomous Databases.
2. **Cache & Estado no Redis 7:** Armazena o snapshot de inventário e contabiliza cada chamada de API OCI por dia (UTC, com TTL defensivo de 48h), exibindo status dinâmicos (`safe < 70%`, `warning 70–90%`, `danger > 90%`).
3. **Leitura Ultrarrápida + Nginx Reverse Proxy:** Os endpoints REST (`/api/v1/*`) respondem diretamente da memória do Redis em **menos de 3 ms**, enquanto o Nginx serve o frontend React 18 e roteia `/api/`, `/metrics` e probes sem problemas de CORS.

---

## 3. Segurança, Privacy Mode e Prontidão para Kubernetes

### Modo Portfólio (Privacy Mode) & Autenticação Administrativa
- Para visitantes públicos não autenticados, a API aplica **mascaramento automático** de OCIDs, nomes de instâncias, volumes, VCNs e IPs públicos — permitindo demonstrar o dashboard ao vivo sem vazar dados sensíveis da tenancy.
- A sincronização sob demanda (*"Sincronizar Agora"*) é protegida por autenticação administrativa **JWT via cookies `HttpOnly`** (`SameSite=Lax`, `Secure`), bloqueio contra força bruta e *rate limiting* adaptativo por IP no Redis.

### Observabilidade Nativa & Kubernetes Lifecycle
- **Prometheus (`/metrics`):** Exporta métricas de runtime Python, tráfego HTTP e métricas de negócio OCI via `prometheus-client`.
- **Kubernetes Probes:** Endpoints semânticos `/livez`, `/readyz` e `/startupz` retornando `200` ou `503` conforme saúde do backend e conectividade com o Redis.
- **API 100% Tipada:** Contratos Pydantic v2 documentados automaticamente em `/docs` (Swagger) e `/redoc`.

---

## 4. Qualidade e Resultados

- **53 testes automatizados passando** no backend com Pytest cobrindo coletores, mascaramento de privacidade, autenticação e endpoints de observabilidade.
- **Detecção automática de desperdício:** Filtra volumes `TERMINATED` (evitando falsos positivos) e destaca exatamente quantos GB de discos órfãos ou IPs fixos ociosos existem na conta.
- **Projeção mensal (*burn-rate*):** Extrapola linearmente o consumo diário até o fim do ciclo para alertar antes de estourar qualquer limite gratuito.
