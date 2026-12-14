---
slug: monitoring-always-free-oci
lang: pt
order: 3
title: OCI Always Free Monitor — Observabilidade, FinOps e Cache < 3ms em FastAPI + Redis
subtitle: Dashboard conteinerizado para auditoria contínua de cotas OCI Always Free, detecção de recursos órfãos, burn-rate mensal, Privacy Mode e prontidão nativa para Kubernetes.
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

Usar a **Oracle Cloud Always Free** de forma contínua em laboratórios e projetos pessoais traz riscos silenciosos:
- **Recursos órfãos:** Boot Volumes ou Block Volumes desvinculados após destruir uma VM continuam consumindo a cota gratuita de 200 GB; IPs públicos reservados ociosos geram alertas ou cobrança.
- **Burn-rate de Compute:** Instâncias Ampere A1 têm limites mensais de `3.000 OCPU-horas` e `18.000 GB-horas`.
- **Cota de API:** Varreduras frequentes demais nos SDKs da OCI podem atingir o limite de `3.000 req/min`.

O **OCI Always Free Monitor** resolve esse cenário centralizando inventário, projeção de consumo e governança em uma aplicação leve e observável.

---

## 2. Todos os Recursos Apresentados no Frontend da Aplicação

A interface SPA em **React 18 + Tailwind CSS** foi organizada para dar visibilidade completa de toda a tenancy Always Free em uma única tela com widgets globais e 3 abas contextuais:

### Barra Superior (Header & Governança)
- **Widget de Chamadas de API OCI:** Exibe o total de chamadas realizadas no dia (UTC), percentual consumido da cota diária, volume da última varredura e badge dinâmico de risco (`safe < 70%`, `warning 70–90%`, `danger > 90%`).
- **Botão "Sincronizar Agora":** Dispara coleta sob demanda na OCI (restrito à sessão administrativa autenticada para proteger cotas).
- **Indicador de Modo Portfólio (Privacy Mode) & Login Admin:** Mostra se os dados sensíveis estão anonimizados e permite autenticação administrativa via modal (`JWT HttpOnly`).

### Alertas Proativos & Projeção Financeira (Topo do Dashboard)
- **Alerta de Discos Órfãos (`OrphanAlert`):** Destaque visual automático sempre que existem Boot Volumes ou Block Volumes sem nenhuma instância ativa vinculada, calculando exatamente a quantidade de volumes e GB desperdiçados (desconsiderando volumes `TERMINATED`).
- **Alerta de IP Fixo Órfão (`OrphanIpAlert`):** Sinaliza IPs públicos reservados que estão alocados na tenancy porém desvinculados de qualquer VNIC.
- **Card de Taxa de Queima (`BurnRateCard`):** Calcula o consumo médio diário das instâncias **Ampere A1 (ARM64)** e projeta linearmente o uso até o fim do mês contra os tetos de **3.000 OCPU-horas** e **18.000 GB-horas**, emitindo avisos visuais em caso de risco de estouro.

### Inventário Completo por Abas (`ResourceInventory`)

| Aba no Frontend | Recursos Listados & Monitorados | Limite Always Free / Detalhes Exibidos |
| :--- | :--- | :--- |
| **Resumo & Discos** | **Compute Ampere A1 (ARM64)** | Alocação combinada de até **4 OCPUs** e **24 GB RAM** + contagem de instâncias ativas |
| **Resumo & Discos** | **Compute AMD Micro (`E2.1.Micro`)** | Contagem de instâncias ativas contra o limite de **2 VMs simultâneas** |
| **Resumo & Discos** | **Armazenamento de Blocos (`VolumesTable`)** | Varredura recursiva em todos os compartimentos (Boot + Block Volumes) contra **200 GB totais**, com status, tamanho e vínculo de cada volume |
| **Resumo & Discos** | **Object Storage (Buckets)** | Consumo agregado nos tiers **Standard (10 GB)** e **Archive / Infrequente (10 GB)** |
| **Rede & Conectividade** | **VCNs & Subnets** | Até **2 Virtual Cloud Networks** gratuitas com detalhamento de sub-redes IPv4/IPv6 |
| **Rede & Conectividade** | **IPs Públicos (Reservados & Efêmeros)** | Cota de **1 IP Público Reservado** gratuito + lista de IPs efêmeros + alerta de IP fixo ocioso |
| **Rede & Conectividade** | **Load Balancers** | **1 Flexible Load Balancer (10 Mbps)** e **1 Network Load Balancer (NLB)** |
| **Rede & Conectividade** | **OCI Bastion Service** | Até **2 instâncias gerenciadas** de Bastion para acesso administrativo privado |
| **Bancos de Dados** | **Autonomous Databases** | Até **2 instâncias autônomas** (**ATP, ADW, JSON, APEX**), soma de até **40 GB** de storage, workload type e estado (`AVAILABLE`, `STOPPED`, etc.) |

---

## 3. Arquitetura Stale-While-Revalidate (`< 3ms`)

Em vez de consultar os SDKs lentos da OCI a cada carregamento de página, o sistema desacopla completamente a **coleta** da **leitura**:

1. **Background Worker Assíncrono (FastAPI):** Executa varreduras recursivas em todos os compartimentos da tenancy a cada 10 minutos e conta cada chamada ao SDK.
2. **Cache & Estado no Redis 7 (`--save ""`):** Armazena o snapshot de inventário e contabiliza a cota diária de API OCI (UTC, TTL defensivo de 48h).
3. **Leitura Ultrarrápida + Nginx Reverse Proxy:** Os endpoints REST (`/api/v1/*`) respondem diretamente da memória do Redis em **menos de 3 ms**, enquanto o Nginx serve o frontend React 18 e roteia `/api/`, `/metrics` e probes sem problemas de CORS.

---

## 4. Segurança, Observabilidade e Prontidão para Kubernetes

- **Privacy Mode & Auth Admin:** Para visitantes não autenticados, OCIDs, instâncias, volumes, VCNs e IPs públicos são mascarados automaticamente. O login administrativo utiliza cookies `HttpOnly` JWT (`SameSite=Lax`, `Secure`), bloqueio contra força bruta e *rate limiting* adaptativo por IP no Redis.
- **Prometheus (`/metrics`):** Exporta mais de 20 gauges de negócio OCI (`oci_storage_orphan_wasted_gb`, `oci_compute_ampere_*`, `oci_network_unassigned_ips_count`, `oci_api_calls_today`) além de métricas HTTP (`http_requests_total`, `http_request_duration_seconds`).
- **Kubernetes Lifecycle Probes:** Endpoints `/livez`, `/readyz` (valida Redis + OCI config) e `/startupz` (aguarda `lifespan` do FastAPI), executando em container Alpine não-privilegiado (`1000:1000`, Pod Security Restricted).
- **Qualidade:** **53 testes automatizados passando** no backend (Pytest + HTTPX + mocks completos) e Swagger/OpenAPI 100% tipado em Pydantic v2.
