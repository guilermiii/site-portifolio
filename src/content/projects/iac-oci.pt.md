---
slug: iac-oci
lang: pt
order: 2
title: IaC OCI — Kubernetes OKE ARM64 Custo Zero ($0) com OIDC Keyless e WireGuard
subtitle: Provisionamento 100% declarativo na Oracle Cloud Always Free (2026) com autenticação sem chaves estáticas, Load Balancer gratuito em state isolado e NFSv4 privado.
category: Cloud & IaC • Oracle Cloud
readingTime: 5 min
date: 2026-12
repoUrl: https://github.com/guilermiii/iac-oci
repoLabel: Repositório iac-oci
diagramUrl: https://raw.githubusercontent.com/guilermiii/iac-oci/main/assets/architecture-dark-2026.svg
diagramAlt: Arquitetura OCI Always Free 2026 com OKE Basic Cluster ARM64, x86-vpn com WireGuard e NFSv4 e GitOps OIDC
tags: Oracle Cloud OCI, OKE ARM64, Terraform, OIDC Keyless, WireGuard VPN, Ingress-Nginx, NFSv4
---

## 1. O Problema: Kubernetes Real em Nuvem sem Custo e sem Chaves Estáticas

Manter um cluster Kubernetes produtivo na Oracle Cloud dentro do tier **Always Free (2026)** exige cuidado técnico em três frentes críticas:

1. **Evitar cobranças acidentais:** No OKE, um `Service` do tipo `LoadBalancer` sem annotations específicas provisiona por padrão um Load Balancer pago de `100 Mbps`.
2. **Segurança no CI/CD:** Armazenar chaves privadas `.pem` estáticas nos Secrets do GitHub Actions aumenta o risco operacional.
3. **Acesso privado e persistência:** Manter o endpoint da API do Kubernetes privado (sem expor à internet) e fornecer armazenamento persistente compartilhado sem pagar por File Storage gerenciado.

---

## 2. Orçamento de Recursos ($0 Always Free 2026)

| Recurso | Alocação no Projeto | Limite Always Free | Custo |
| :--- | :--- | :--- | :--- |
| **OKE Control Plane** | `BASIC_CLUSTER` (endpoint privado) | Gratuito | **$0** |
| **Compute ARM (`A1.Flex`)** | 1 worker node × 2 OCPUs / 12 GB RAM | 2 OCPUs / 12 GB RAM | **$0** |
| **Compute x86 (`E2.1.Micro`)** | 1 instância `x86-vpn` (1/8 OCPU / 1 GB RAM) | 2 instâncias Micro | **$0** |
| **Block & Boot Volumes** | 50 GB (Worker) + 50 GB (`x86-vpn`) + 50 GB (NFS) = **150 GB** | 200 GB totais | **$0** |
| **Load Balancer + IP Fixo** | NLB ou Flexible 10 Mbps + 1 IP Reservado | 1 LB Always Free | **$0** |

---

## 3. Decisões de Arquitetura

### 1. Autenticação Federada via OIDC Token Exchange (Keyless CI/CD)
O pipeline no GitHub Actions (`.github/workflows/main.yaml`) não utiliza chaves `.pem` permanentes. Ele realiza troca de token via **OpenID Connect (OIDC)**, emitindo tokens UPST de curta duração (60 minutos) limitados às políticas IAM estritas do grupo `GithubActionsGroup`.

### 2. Separação de State: Infra OCI vs. `k8s-addons/`
O IP público reservado é mantido na stack raiz (`terraform.tfstate`), enquanto o **`ingress-nginx`** (Deployment, IngressClass, RBAC e `Service LoadBalancer`) é gerenciado em uma stack Terraform dedicada (`k8s-addons/`) usando `hashicorp/helm` e `terraform_remote_state`.

Essa separação traz dois benefícios imediatos:
- O GitHub Actions executa `terraform apply` na infra OCI sem depender de túnel privado até a API do OKE.
- A stack `k8s-addons/` aplica **travas obrigatórias de custo zero** para o Network Load Balancer (L4 TCP Passthrough, sem teto de 10 Mbps) ou Flexible LB 10 Mbps.

### 3. Instância `x86-vpn`: Hub WireGuard + Servidor NFSv4 Privado
Para aproveitar o tier gratuito com máxima eficiência, a instância `x86-vpn` acumula duas funções isoladas:
- **Hub WireGuard P2P (`10.200.0.0/24`):** Conecta dispositivos remotos ao homelab on-premise com atualização DuckDNS via cron, sem rotear tráfego para a VCN interna.
- **Servidor NFSv4 Privado (50 GB):** Um segundo Block Volume paravirtualizado exportado exclusivamente para a subnet privada dos workers do OKE (`10.0.2.0/24`), protegido por NSG e regra persistente de `iptables` na porta TCP `2049`.

---

## 4. Resultados Alcançados

- **Custo mensal estritamente $0**, com 50 GB de folga na cota gratuita de armazenamento.
- **Acesso administrativo 100% privado** via OCI Bastion Service e túnel SSH automatizado (`./scripts/ssh-connect.sh`).
- **Esteira GitOps segura** sem segredos estáticos e com state locking nativo no OCI Object Storage.
