---
slug: monitoring-always-free-oci
lang: pt
order: 3
title: OCI Always Free Monitor — Observabilidade, FinOps e Cache < 3ms em FastAPI + Redis
subtitle: Dashboard conteinerizado para auditoria contínua dos 19 recursos do plano OCI Always Free (Padrão 2026), detecção de órfãos, burn-rate mensal, Privacy Mode e prontidão Kubernetes.
category: Observabilidade & FinOps
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/monitoring-always-free-oci
repoLabel: Repositório monitoring-always-free-oci
diagramUrl: /images/monitoring-always-free-oci-architecture.svg
diagramAlt: Diagrama animado de arquitetura do OCI Always Free Monitor com React 18, Nginx, FastAPI, Redis 7, Prometheus, Kubernetes Probes e APIs da Oracle Cloud
tags: FastAPI, React 18, Redis 7, Prometheus, Kubernetes Probes, Docker Compose, FinOps
---

## 1. O Problema: Evitar Cobranças Acidentais e Throttling na OCI

Usar a **Oracle Cloud Always Free (Padrão 2026)** de forma contínua em laboratórios e projetos pessoais traz riscos silenciosos:
- **Recursos órfãos:** Boot Volumes ou Block Volumes desvinculados após destruir uma VM continuam consumindo a cota gratuita de `200 GB`; IPs públicos reservados ociosos podem gerar cobrança.
- **Burn-rate mensal:** Instâncias Ampere A1 (2 OCPUs / 12 GB no padrão 2026) possuem cota de `1.500 OCPU-horas/mês` e o tráfego de saída tem teto gratuito de `10 TB/mês`.
- **Cota de API:** Varreduras frequentes demais nos SDKs da OCI podem atingir limites de requisições.

O **OCI Always Free Monitor** centraliza inventário, projeção de consumo e governança de todos os **19 recursos Always Free** em uma aplicação leve e observável.

---

## 2. Todos os 19 Recursos Apresentados no Frontend (Padrão 2026)

A interface SPA em **React 18 + Tailwind CSS** apresenta uma tela de entrada com escolha entre **Acesso Administrativo** e **Modo Portfólio (dados anonimizados)**, barra superior com **Cota de API diária (UTC)**, **Projeção Mensal & Taxa de Queima (Burn-Rate)** para Ampere OCPU-Horas (`1.500h/mês`) e Tráfego de Saída (`10 TB/mês`), alertas de recursos órfãos e um **Inventário Completo com 9 abas**, busca em tempo real e filtro de status (*Todos*, *Provisionados*, *Não Provisionados*):

| Categoria | Recurso Monitorado no Frontend | Limite Gratuito (Always Free 2026) |
| :--- | :--- | :--- |
| **Compute** | **Compute ARM (Ampere A1 Flex)** | **2.0 OCPUs / 12.0 GB RAM** (`1.500 OCPU-h/mês`) |
| **Compute** | **Compute x86 (AMD E2.1.Micro)** | **2 instâncias** (`1/8 OCPU / 1 GB` cada) |
| **Kubernetes** | **OKE Kubernetes Control Plane (Basic)** | Control Plane `BASIC_CLUSTER` gratuito (`$0`) |
| **Kubernetes** | **Container Registry (OCIR)** | **500 MB** gratuitos de imagens Docker/OCI |
| **Armazenamento** | **Armazenamento de Blocos (Boot + Block)** | **200 GB** combinados (Balanced 10 VPU) + detector de volumes órfãos |
| **Armazenamento** | **Volume Backups (Boot & Block)** | Até **5 backups** gratuitos (snapshots manuais ou agendados) |
| **Armazenamento** | **Armazenamento de Objetos (Buckets)** | **20 GB** combinados (Standard + Infrequent + Archive) |
| **Rede** | **VCNs & Gateways** | Até **2 VCNs** + Subnets + IGW / NAT / Service Gateway |
| **Rede** | **IPs Públicos (Reservados & Efêmeros)** | **1 IP Público Fixo Reservado** + efêmeros + alerta de IP órfão |
| **Rede** | **Load Balancers (Flexible + NLB)** | **1 Flexible LB (10 Mbps)** + **1 Network LB (NLB)** |
| **Rede** | **OCI Bastion Service** | Até **2 Bastions** gratuitos (`TTL até 3h`, SSH / túnel K8s) |
| **Rede** | **Site-to-Site VPN (IPsec)** | Até **50 conexões IPsec** gerenciadas gratuitas |
| **Rede** | **Tráfego de Saída (Outbound Egress)** | **10.0 TB / mês** gratuitos na região home |
| **Bancos de Dados** | **Oracle Autonomous Database (ATP/ADW/JSON/APEX)** | **2 bancos** / **40 GB** totais (1 OCPU por banco) |
| **Bancos de Dados** | **Oracle NoSQL Database** | **3 tabelas** (`25 GB/tabela` • `133M ops/mês`) |
| **Bancos de Dados** | **MySQL HeatWave (`MySQL.Free`)** | **1 instância** (`50 GB` dados + `50 GB` backup) |
| **Segurança & Extras** | **OCI Vault (KMS Keys & Secrets)** | **20 chaves HSM** + **150 secrets** (ideal para ESO no OKE) |
| **Segurança & Extras** | **OCI Certificates (CAs & Certificados)** | Até **5 CAs** privadas + **150 certificados** TLS |
| **Segurança & Extras** | **Monitoring Alarms & Notifications (ONS)** | **500M datapoints** + **1M HTTPS** / **1.000 e-mails/mês** |

---

## 3. Arquitetura Stale-While-Revalidate (`< 3ms`)

Em vez de consultar os SDKs lentos da OCI a cada carregamento de página, o sistema desacopla completamente a **coleta** da **leitura**:

1. **Background Worker Assíncrono (FastAPI):** Executa varreduras recursivas em todos os compartimentos da tenancy a cada 10 minutos e contabiliza cada chamada ao SDK.
2. **Cache & Estado no Redis 7 (`--save ""`):** Armazena o snapshot de inventário e contabiliza a cota diária de API OCI (UTC, TTL defensivo de 48h).
3. **Leitura Ultrarrápida + Nginx Reverse Proxy:** Os endpoints REST (`/api/v1/*`) respondem diretamente da memória do Redis em **menos de 3 ms**, enquanto o Nginx serve o frontend React 18 e roteia `/api/`, `/metrics` e probes sem problemas de CORS.

---

## 4. Segurança, Observabilidade e Prontidão para Kubernetes

- **Privacy Mode & Auth Admin:** Visitantes públicos acessam o *Modo Portfólio* com OCIDs, nomes e IPs ofuscados automaticamente. O acesso administrativo usa **JWT via cookies `HttpOnly`** (`SameSite=Lax`, `Secure`), hash `bcrypt`, bloqueio contra força bruta e *rate limiting* adaptativo por IP no Redis.
- **Prometheus (`/metrics`):** Exporta mais de 20 gauges de negócio OCI (`oci_storage_orphan_wasted_gb`, `oci_compute_ampere_*`, `oci_network_unassigned_ips_count`, `oci_api_calls_today`) além de métricas HTTP (`http_requests_total`, `http_request_duration_seconds`).
- **Kubernetes Lifecycle Probes:** Endpoints `/livez`, `/readyz` (valida Redis + OCI config) e `/startupz`, executando em container Alpine não-privilegiado (`1000:1000`, Pod Security Restricted).
- **Qualidade:** **53 testes automatizados passando** no backend (Pytest + HTTPX + mocks completos) e Swagger/OpenAPI 100% tipado em Pydantic v2.
