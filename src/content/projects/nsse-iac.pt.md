---
slug: nsse-iac
lang: pt
order: 4
title: NSSE IaC — Construindo na Unha a Infraestrutura de um E-commerce na AWS
subtitle: Um projeto em andamento escrito linha por linha em Terraform (> 1.11): da rede Multi-AZ, Zero-Trust via SSM e patching automatizado até a arquitetura final com mensageria (SNS/SQS), bancos gerenciados e Kubernetes (kubeadm + Ansible).
category: Cloud & IaC • AWS (Em Evolução)
readingTime: 9 min
date: 2026-12
repoUrl: https://github.com/guilermiii/nsse-iac
repoLabel: Repositório nsse-iac
diagramUrl: /images/nsse/nsse-target-architecture.svg
diagramAlt: Diagrama animado da arquitetura final alvo do NSSE na AWS com 5 fluxos end-to-end
tags: AWS, Terraform > 1.11, AWS SSM, Patch Management, S3 Lockfile, SQS/SNS, Ansible kubeadm
---

## 1. Sobre o Projeto (e por que estou escrevendo tudo na mão)

O **NSSE (Not-So-Simple E-commerce)** é um projeto que **ainda está em desenvolvimento ativo**. Todo o código de infraestrutura — arquivos `.tf`, módulos reutilizáveis e scripts Shell — está sendo escrito manualmente por mim conforme avanço nos estudos, trazendo melhorias práticas no caminho (como usar Terraform `> 1.11` com `use_lockfile = true` no backend S3 e AWS Provider `~> 6.0`).

Prefiro deixar bem claro aqui **onde o projeto está hoje** e **qual é a arquitetura final que vou alcançar** ao completar as 7 camadas — porque em engenharia real a infraestrutura cresce por blocos isolados, testando e entendendo cada decisão antes de empilhar a próxima.

---

## 2. Arquitetura Final Alvo (Os 5 Fluxos do Diagrama Acima)

O diagrama animado lá no topo resume o desenho completo que o repositório vai entregar ao final:

1. **DNS & Borda Segura (`site/`):** **Route 53** direciona o tráfego para o **CloudFront**, protegido por **AWS WAF** e certificados TLS gerenciados pelo **ACM**.
2. **Estático + Dinâmico:** O CloudFront entrega o frontend estático direto de um bucket **S3** privado (sem acesso público direto) e encaminha chamadas de API para o **Elastic Load Balancing (ELB)**.
3. **Compute & Cluster Kubernetes (`server/` + `observability/` + `ansible/`):** O ELB distribui carga para instâncias **EC2** privadas em **Auto Scaling Groups** (escaladas com **CloudWatch + Metrics Insights**), onde o **Ansible** (usando inventário dinâmico `aws_ec2`) faz o bootstrap de um cluster **Kubernetes com `kubeadm`**.
4. **Containers:** Os nós puxam as imagens dos microsserviços (`Main API`, `InvoiceGenerator`, `Notificator`) do **Amazon ECR**.
5. **Dados & Mensageria Assíncrona (`serverless/`):** **Amazon Aurora** (relacional), **DocumentDB** (MongoDB), **Secrets Manager** (credenciais rotacionáveis), **S3** (notas fiscais, relatórios e logs) e o fluxo assíncrono de pedidos com **SNS fan-out → SQS + DLQ → SES**.

---

## 3. O Que Já Está de Pé Hoje (Stacks 01, 02 e 03)

![Arquitetura atualmente implementada no NSSE (Stacks 01 a 03 e Patching SSM)](/images/nsse/nsse-current-infra.svg)

Em vez de jogar tudo num único `terraform.tfstate` gigante (onde um erro em um servidor pode colocar a rede inteira em risco), cada domínio tem seu próprio state remoto no S3:

### Stack 01 — `backend/`: State Locking Nativo sem DynamoDB
No Terraform moderno (`> 1.11`), não faz mais sentido criar e manter tabela DynamoDB só para travar execução concorrente de state. O próprio backend S3 já resolve isso nativamente com `use_lockfile = true`, aliado à autenticação via `STS AssumeRole` com `external_id`:

```hcl
terraform {
  required_version = "> 1.11.0"
  backend "s3" {
    bucket       = "nsse-tf-state-files-guilermiiii"
    key          = "prod/main.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true # State locking nativo no S3 (sem DynamoDB)
  }
}

provider "aws" {
  region = var.region
  default_tags { tags = var.tags }
  assume_role {
    role_arn    = var.assume_role.arn
    external_id = var.assume_role.external_id
  }
}
```

### Stack 02 — `network/`: CIDR `/27`, os 5 IPs Reservados e 2 NAT Gateways
A VPC (`10.0.0.0/24`) foi fatiada em 4 subnets `/27` distribuídas entre `us-east-1a` e `us-east-1b`:
- **Públicas:** `10.0.0.0/27` (AZ A) e `10.0.0.64/27` (AZ B), apontando `0.0.0.0/0` para o **Internet Gateway**.
- **Privadas:** `10.0.0.32/27` (AZ A) e `10.0.0.96/27` (AZ B), cada uma com rota de saída para o **NAT Gateway da própria AZ**.

Um detalhe que anotei em `notes/aws-network.md` e que muita gente esquece no planejamento de CIDR: em toda subnet na AWS, **5 IPs são reservados** (rede, roteador da VPC, DNS interno, reserva futura e broadcast). Então uma `/27` de 32 endereços entrega **27 IPs utilizáveis**. E colocar **1 NAT Gateway por AZ** evita tanto ponto único de falha (se a AZ A cair, a AZ B continua saindo para a internet) quanto cobrança desnecessária de tráfego *cross-AZ*.

### Stack 03 — `server/`: EC2 Privadas, Zero-Trust via SSM e Patching Sem Quebrar Produção
A stack `server/` descobre VPC, subnets privadas e a AMI Debian mais recente via **Data Sources** e instancia o módulo reutilizável `modules/ec2` para dois Auto Scaling Groups: **Control Plane** e **Workers**.

Dois detalhes práticos de resiliência que implementei no módulo `modules/ec2`:
- **Launch Template** com `disable_api_stop = true` e `disable_api_termination = true` para evitar desligamento/remoção acidental.
- **Auto Scaling Group** com `instance_maintenance_policy` (`min_healthy_percentage = 100` e `max_healthy_percentage = 200`), garantindo que substituições de instâncias nunca derrubem a capacidade abaixo de 100%:

```hcl
resource "aws_autoscaling_group" "this" {
  name                      = var.auto_scaling_group.name
  max_size                  = var.auto_scaling_group.max_size
  min_size                  = var.auto_scaling_group.min_size
  desired_capacity          = var.auto_scaling_group.desired_capacity
  vpc_zone_identifier       = var.auto_scaling_group.vpc_zone_identifier

  instance_maintenance_policy {
    min_healthy_percentage = var.auto_scaling_group.instance_maintenance_policy.min_healthy_percentage
    max_healthy_percentage = var.auto_scaling_group.instance_maintenance_policy.max_healthy_percentage
  }
}
```

#### Acesso Sem Porta 22 e Sem Bastion Host
Nenhuma EC2 tem IP público ou porta 22 aberta no Security Group. O script `user_data` instala o `amazon-ssm-agent`, a instância recebe o **IAM Instance Profile** (`AmazonSSMManagedInstanceCore`) e toda comunicação acontece de dentro para fora na porta HTTPS `443`. Para entrar no servidor basta rodar:

```bash
aws ssm start-session --target <instance-id> --region us-east-1
```

E lá na etapa 07 (`ansible/`), esse mesmo canal vai permitir fazer **SSM Port Forwarding na porta `6443`** para falar com o `kube-apiserver` sem expor o cluster para a internet.

#### Patch Management Debian Sem "Day 0"
Um risco clássico em produção é atualizar pacotes cegamente no dia em que saem e acabar derrubando algum binário. Em `ssm.patching.baseline.tf`, montei um **Patch Baseline customizado** usando blocos `dynamic` aninhados: só entra patch de segurança (`approved_patches_enable_non_security = false`), com janela de carência (`approve_after_days`) para dar tempo de qualquer pacote bugado ser retirado antes de chegar nos servidores:

```hcl
resource "aws_ssm_patch_baseline" "this" {
  name                                 = "DebianProductionBaseLine"
  operating_system                     = "DEBIAN"
  approved_patches_enable_non_security = false

  dynamic "approval_rule" {
    for_each = var.debian_production_patch_baseline
    content {
      approve_after_days = approval_rule.value.approve_after_days
      compliance_level   = approval_rule.value.compliance_level
      dynamic "patch_filter" {
        for_each = approval_rule.value.patch_filters
        content {
          key    = patch_filter.value.key
          values = patch_filter.value.values
        }
      }
    }
  }
}
```

A execução via State Manager (`AWS-RunPatchBaseline`) roda com `max_concurrency = 1` e `max_errors = 0` (se der erro em um nó, para na hora) e grava os logs no bucket `logs-bucket-nsse`, protegido por uma Bucket Policy que libera **apenas `s3:PutObject`** para a role da instância.

---

## 4. Onde Estou Avançando Agora: Stack 04 (`serverless/`) e Mensageria

![Fluxo animado de mensageria assíncrona com SNS Fan-out, filas SQS, consumidores idempotentes e DLQ](/images/nsse/nsse-messaging-fanout.svg)

A base de estado da `serverless/` já está criada e agora estou entrando na camada de **mensageria e dados**. Pensando em um e-commerce real em dia de **Black Friday**, não faz sentido travar o cliente na tela esperando o backend emitir nota fiscal, disparar e-mail e reconciliar estoque tudo de forma síncrona — o custo de escalar isso explode e a experiência fica péssima.

Por isso o fluxo de pedido confirmado (`OrderConfirmed`) segue o padrão **Pub/Sub + Filas Desacopladas**:
1. A **Main API** confirma o pagamento, muda o pedido de *pendente* para *pago*, publica **1 única mensagem** no tópico **Amazon SNS (`OrderConfirmedTopic`)** e já responde `200 OK` para o cliente.
2. O SNS faz **fan-out (1:N)** entregando cópias simultâneas para 3 filas **Amazon SQS** independentes: `InvoiceQueue`, `EmailNotificationQueue` (que aciona o **Amazon SES**) e `ProductStockQueue`.
3. **Idempotência obrigatória:** em filas distribuídas como o **SQS Standard**, mensagens podem chegar duplicadas ou fora de ordem (já o **FIFO** garante ordem estrita, mas com menos vazão e custo maior). Por isso os consumidores precisam filtrar duplicadas pelo ID do pedido.
4. **Dead Letter Queue (DLQ) + Redrive Policy:** se um consumidor falhar repetidamente em uma mensagem, ela sai da fila principal e cai na DLQ. Isso ajuda muito no troubleshooting: você corrige o bug com calma e usa o **Redrive** para reprocessar tudo sem perder nenhum pedido.

### Trade-offs que Documentei nas Anotações (`notes/`)

| Serviço / Camada | Quando Escolher no Projeto | Trade-off Principal |
| :--- | :--- | :--- |
| **Amazon SQS** | Filas 1:1 para *background jobs* e *load leveling* em picos | Exige consumidores idempotentes (Standard) ou limite de throughput (FIFO) |
| **Amazon SNS** | Fan-out 1:N entregando o mesmo evento para múltiplas filas | Roteamento mais simples que o EventBridge |
| **EventBridge** | Roteamento complexo inspecionando payload JSON / SaaS | Latência ligeiramente maior e limites menores que SNS |
| **Kinesis / Kafka** | Event streaming com *replay* de histórico e partições | Muito mais complexo de operar quando filas simples já resolvem |
| **EBS (`gp3`) vs S3** | EBS para disco do SO/dados de bloco; S3 para PDFs, relatórios e logs | Instance Store perde dados ao desligar; EFS só quando precisa de NFS compartilhado |

---

## 5. Roadmap Completo das 7 Camadas

| Ordem | Camada | State no S3 | Escopo | Status |
| :---: | :--- | :--- | :--- | :--- |
| **01** | `backend/` | `prod/main.tfstate` | Remote Backend S3 (`use_lockfile = true`), `STS AssumeRole` + `ExternalId` | ✅ Concluído |
| **02** | `network/` | `prod/network.tfstate` | VPC `10.0.0.0/24`, IGW, 4 subnets `/27`, 2 EIPs, 2 NAT Gateways e Route Tables | ✅ Concluído |
| **03** | `server/` | `prod/server.tfstate` | Módulo `modules/ec2`, ASGs Control Plane & Worker, IAM/SSM e **SSM Patch Manager** + S3 Logs | ✅ Concluído |
| **04** | `serverless/` | `prod/serverless.tfstate` | Scaffold pronto; evoluindo para **SQS/SNS/SES**, **Aurora**, **DocumentDB**, **Secrets Manager** e Lambdas | 🚧 Em andamento |
| **05** | `site/` | `prod/site.tfstate` | Frontend estático no **S3**, **CloudFront**, **WAF**, **ACM** e **Route 53** | 📋 Planejado |
| **06** | `observability/` | `prod/observability.tfstate` | Dashboards, alarmes e **CloudWatch Metrics Insights** ligados ao Auto Scaling | 📋 Planejado |
| **07** | `ansible/` | *(Inventário `aws_ec2`)* | Bootstrap do **Kubernetes (`kubeadm`)** nas EC2 privadas + acesso via **SSM Port Forwarding (`6443`)** | 📋 Planejado |

---

## 6. Meu Caderno de Estudos (`notes/`)

Mantenho tudo o que estudo e testo anotado em [`notes/`](https://github.com/guilermiii/nsse-iac/tree/main/notes) (Obsidian) para revisitar trade-offs e comandos sempre que preciso:

| Guia no GitHub | Assuntos Documentados |
| :--- | :--- |
| [Terraform & Boas Práticas](https://github.com/guilermiii/nsse-iac/blob/main/notes/terraform.md) | S3 `use_lockfile` vs. DynamoDB, variáveis/segredos, dependência de rede, provider TLS e `dynamic blocks` |
| [Redes na AWS](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-network.md) | CIDR, os 5 IPs reservados pela AWS por subnet, Multi-AZ, IGW vs. NAT Gateway |
| [Computação (EC2, ASG & SSM)](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-compute.md) | AMIs, Launch Templates, `instance_maintenance_policy`, IAM Instance Profile e SSM |
| [Patch Management com SSM](https://github.com/guilermiii/nsse-iac/blob/main/notes/patch-managing.md) | Patch Baselines customizadas, janela de carência, State Manager vs. Run Command e logs S3 |
| [Armazenamento na AWS](https://github.com/guilermiii/nsse-iac/blob/main/notes/storage.md) | Comparativo prático entre Instance Store, EBS (`gp3`/`io2`), EFS/FSx e S3 |
| [Mensageria e Filas](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-messaging.md) | Desacoplamento em picos (Black Friday), idempotência, DLQ + Redrive Policy e SQS vs. SNS vs. EventBridge vs. Kafka |
