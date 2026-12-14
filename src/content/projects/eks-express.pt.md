---
slug: eks-express
lang: pt
order: 1
title: EKS Express & Estudo-AI — Do Terraform na Unha à Engenharia de Plataforma Assistida por IA
subtitle: Como construí uma arquitetura Amazon EKS modular em 2 stacks manualmente (refatorada com Antigravity) e evoluí o laboratório de estudos no estudo-ai com Floci local, ADRs e Skills.
category: Cloud & IaC • AWS + AI Lab
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/eks-express
repoLabel: Repositório eks-express
secondaryRepoUrl: https://github.com/guilermiii/estudo-ai
secondaryRepoLabel: Repositório estudo-ai
diagramUrl: https://raw.githubusercontent.com/guilermiii/eks-express/main/docs/img/architecture.svg
diagramAlt: Diagrama de arquitetura do EKS Express com VPC Multi-AZ, Amazon EKS, Karpenter, WAFv2 e AMP/AMG
tags: AWS, Amazon EKS, Terraform Modular, Karpenter v1, AWS WAFv2, Floci, Antigravity CLI
---

## 1. Contexto: Do Código na Unha ao Estudo de Caso com IA

Este deep-dive conecta **dois repositórios complementares** da minha jornada em Cloud e Infraestrutura como Código na AWS:

- **[`eks-express`](https://github.com/guilermiii/eks-express):** Construído **na unha** (mão na massa em HCL, rede Multi-AZ, EKS, Karpenter, WAFv2 e observabilidade). O **Google Antigravity** entrou apenas na etapa de **refatoração para Terraform modular**, ajudando a separar módulos puros (`modules/`) das composições por ambiente (`environments/prod/`).
- **[`estudo-ai`](https://github.com/guilermiii/estudo-ai):** Criado como um **estudo de caso aberto** para explorar como agentes de IA, **Rules**, **Skills** e **MCP Servers** (AWS, Terraform e GitHub) podem operar junto de um fluxo real de Engenharia de Plataforma — inclusive validando uma arquitetura EKS de 5 stacks **100% localmente no Floci**, sem precisar pagar conta AWS.

---

## 2. Arquitetura do `eks-express` (2 Stacks Isoladas)

Ao evoluir o `eks-express`, o maior ganho arquitetural veio da separação recomendada pela própria HashiCorp entre **infraestrutura base AWS** e **recursos in-cluster Kubernetes/Helm**:

| Stack (`environments/prod/`) | Remote State (`S3`) | Providers | Módulos Compostos |
| :--- | :--- | :--- | :--- |
| `01-foundation/` | `prod/foundation.tfstate` | `aws` | `modules/network`, `modules/eks`, `modules/security-waf` |
| `02-platform/` | `prod/platform.tfstate` | `aws`, `helm`, `kubernetes`, `kubectl` | `modules/eks-addons`, `modules/karpenter`, `modules/monitoring` |

### Por que 2 stacks em vez de 1 state monolítico?
Quando `aws_eks_cluster` e os providers `kubernetes`/`helm` vivem no mesmo state, o Terraform frequentemente falha na inicialização do `plan` antes mesmo de o cluster existir. Separar em `01-foundation` e `02-platform` eliminou esse acoplamento, manteve o deploy completo em apenas **2 execuções** e ainda utilizou **S3 State Locking nativo (`use_lockfile = true`)**, dispensando tabelas DynamoDB legadas.

### Principais Componentes Provisionados
- **Rede Multi-AZ (`modules/network`):** VPC `10.0.0.0/24` com subnets públicas, privadas para EKS e privadas de observabilidade distribuídas por AZ via `for_each`, com NAT Gateways dedicados por zona.
- **Autoscaling Moderno (`modules/karpenter`):** Karpenter v1 instalado via Helm OCI (CRDs + Controller), `EC2NodeClass` e `NodePool` para provisionamento rápido sob demanda.
- **Segurança de Borda (`modules/security-waf`):** AWS WAFv2 Web ACL com *geo-blocking*, AWS Managed Rules e resposta `403` estruturada em JSON.
- **DNS & Observabilidade (`modules/eks-addons` e `modules/monitoring`):** AWS Load Balancer Controller, External DNS (Cloudflare), Node Exporter, Amazon Managed Prometheus (AMP) e Amazon Managed Grafana (AMG).

```text
eks-express/
├── modules/
│   ├── network/          # VPC, IGW, NAT GWs, Subnets (for_each) e Route Tables
│   ├── eks/              # EKS v1.35, Node Group, IAM, Access Entries e OIDC
│   ├── eks-addons/       # AWS Load Balancer Controller e External DNS (Cloudflare)
│   ├── karpenter/        # Karpenter v1 (Helm OCI, EC2NodeClass e NodePool)
│   ├── security-waf/     # AWS WAFv2 Web ACL
│   └── monitoring/       # Node Exporter, AMP, Scraper EKS e AMG
└── environments/prod/
    ├── 01-foundation/    # Stack 1: network + eks + security-waf
    └── 02-platform/      # Stack 2: eks-addons + karpenter + monitoring
```

---

## 3. Correlação com o `estudo-ai` (Estudo de Caso & Validação Local)

Enquanto o `eks-express` consolidou minha base prática em Terraform modular na AWS, o **`estudo-ai`** levou a pergunta um passo adiante: *como padronizar decisões arquiteturais (ADR), governança GitFlow e testes locais de infraestrutura usando agentes de IA com segurança?*

### Comparação Direta Entre os Dois Repositórios

| Aspecto | `eks-express` | `estudo-ai` |
| :--- | :--- | :--- |
| **Propósito** | Infraestrutura AWS EKS pronta para uso real | Laboratório de Engenharia Assistida por IA + Validação Local |
| **Papel da IA** | Apenas refatoração do código feito na mão para módulos | Estudo completo de Rules, Skills, ADRs e MCPs no Antigravity CLI |
| **Stacks Terraform** | 2 stacks (`01-foundation`, `02-platform`) | 5 stacks (`01-networking` até `05-observability`) guiadas por `ADR-001` |
| **Execução / Testes** | AWS real (Terraform `>= 1.11`, EKS `1.35`) | 100% local e gratuito no **Floci** (emulador AWS/GCP/OCI) |

### O que foi construído no `estudo-ai`
1. **ADR-001 + 5 Stacks Desacopladas:** `01-networking` (3 AZs), `02-security-edge` (Route 53, ACM, WAFv2), `03-eks-cluster` (EKS 1.36, IRSA, ECR), `04-eks-addons` (SQS/EventBridge para Spot Interruption + Helm) e `05-observability` (AMP/AMG).
2. **Validação Local com Floci:** Permite rodar `terraform init/apply`, criar bucket S3 de state, gerar `kubeconfig` e testar `kubectl get pods -A` localmente via Docker sem gastar nada na nuvem.
3. **Governança para Agentes (`.agents/`):**
   - **Rules:** `gitflow-ci-delivery.md` (branches `feature/*`, Conventional Commits, PR + CI obrigatório), `terraform-naming-conventions.md` e `kubernetes-manifest-best-practices.md`.
   - **Skills:** `floci`, `terraform-deploy`, `dockerfile-builder`, `docker-build-push` (multi-arch + Trivy + SBOM/SLSA) e `github-workflow`.

### Integração de MCP Servers (Exemplo: `terraform-mcp-server`)
No laboratório `estudo-ai`, os agentes operam com documentação viva via MCP Servers (`aws-mcp`, `github` e `terraform` containerizado):

```json
{
  "terraform": {
    "disabled": false,
    "command": "docker",
    "args": ["run", "-i", "--rm", "hashicorp/terraform-mcp-server:1.5.0"]
  }
}
```

---

## 4. Lições Aprendidas

- **Escrever na mão primeiro faz diferença:** construir o `eks-express` manualmente me deu domínio real sobre dependências de IAM, rotas, subnets e state — o que tornou muito mais seguro revisar e guiar a refatoração modular depois.
- **IA precisa de trilhos (Rules & ADRs):** no `estudo-ai`, ficou claro que agentes de IA entregam código muito mais consistente quando trabalham sob regras explícitas de nomenclatura, GitFlow, segurança e validação automatizada.
