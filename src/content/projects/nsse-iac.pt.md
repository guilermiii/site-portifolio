---
slug: nsse-iac
lang: pt
order: 4
title: NSSE IaC — Construindo na Unha a Infraestrutura de um E-commerce na AWS
subtitle: Um projeto em andamento escrito linha por linha em Terraform (> 1.11): da rede Multi-AZ e patching automatizado via SSM até a arquitetura final com mensageria, bancos gerenciados e Kubernetes (kubeadm + Ansible).
category: Cloud & IaC • AWS (Em Evolução)
readingTime: 6 min
date: 2026-12
repoUrl: https://github.com/guilermiii/nsse-iac
repoLabel: Repositório nsse-iac
diagramUrl: https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-target-architecture.svg
diagramAlt: Arquitetura final alvo do projeto NSSE na AWS com 5 fluxos end-to-end
tags: AWS, Terraform > 1.11, AWS SSM, Patch Management, S3 Lockfile, SQS/SNS, Ansible kubeadm
---

## 1. Sobre o Projeto (e por que estou fazendo tudo na mão)

O **NSSE (Not-So-Simple E-commerce)** é um projeto que ainda **está em desenvolvimento ativo**. Todo o código de infraestrutura — arquivos `.tf`, módulos e scripts Shell — estou escrevendo **na mão**, acompanhando as aulas e aplicando melhorias que fazem sentido no dia a dia real (como usar o *state locking* nativo do S3 com `use_lockfile = true` no Terraform `> 1.11`, em vez de subir tabela DynamoDB só para travar state, além do AWS Provider `~> 6.0`).

A ideia aqui não é mostrar algo "mágico e pronto", mas sim documentar a evolução real de uma arquitetura AWS que vai sustentar um e-commerce com microsserviços, filas assíncronas e um cluster **Kubernetes com `kubeadm` via Ansible** no final.

---

## 2. Onde Quero Chegar: A Arquitetura Final Alvo

O diagrama lá no topo mostra o desenho completo que o projeto vai alcançar ao fim das 7 camadas, dividido em **5 fluxos principais**:

1. **Borda e DNS:** **Route 53** apontando para o **CloudFront**, protegido por **AWS WAF** e certificados TLS no **ACM**.
2. **Estático + Dinâmico:** O CloudFront entrega o frontend estático direto de um bucket **S3** privado e manda o tráfego de API para o **Elastic Load Balancing (ELB)**.
3. **Compute e Kubernetes (`kubeadm`):** O ELB distribui carga para instâncias **EC2** em **Auto Scaling Groups** (monitoradas pelo **CloudWatch + Metrics Insights**), onde o **Ansible** (com inventário dinâmico `aws_ec2`) vai subir o cluster Kubernetes.
4. **Containers:** Os nós puxam as imagens dos microsserviços (`Main API`, `InvoiceGenerator`, `Notificator`) do **Amazon ECR**.
5. **Dados e Mensageria Assíncrona:** **Aurora** (relacional), **DocumentDB** (MongoDB), **Secrets Manager**, **S3** para relatórios/logs e o fluxo de pedidos via **SNS** (`OrderConfirmedTopic`) distribuindo em *fan-out* para filas **SQS** (`InvoiceQueue`, `EmailNotificationQueue`, `ProductStockQueue`) com **DLQ** e envio de e-mail via **SES**.

---

## 3. Onde Estou Agora: Roadmap Transparente das 7 Camadas

Cada camada tem seu próprio `.tfstate` isolado no S3 para não misturar rede com servidores ou mensageria:

| Ordem | Camada | State no S3 | O que faz | Status |
| :---: | :--- | :--- | :--- | :--- |
| **01** | `backend/` | `prod/main.tfstate` | Remote Backend S3 (`use_lockfile = true`), `STS AssumeRole` com `ExternalId` e `default_tags` | ✅ Concluído |
| **02** | `network/` | `prod/network.tfstate` | VPC `10.0.0.0/24`, IGW, 2 subnets públicas + 2 privadas (`us-east-1a/b`), EIPs, 2 NAT Gateways e Route Tables | ✅ Concluído |
| **03** | `server/` | `prod/server.tfstate` | Módulo `modules/ec2` (Launch Template + ASG Control Plane & Worker), IAM Profile, Security Groups e **SSM Patch Manager** + logs S3 | ✅ Concluído |
| **04** | `serverless/` | `prod/serverless.tfstate` | Base do state pronta; entrando agora em mensageria (**SQS/SNS/SES**), **Aurora**, **DocumentDB**, **Secrets Manager** e Lambdas | 🚧 Em andamento |
| **05** | `site/` | `prod/site.tfstate` | Frontend estático no **S3**, **CloudFront**, **WAF**, **ACM** e **Route 53** | 📋 Planejado |
| **06** | `observability/` | `prod/observability.tfstate` | Dashboards, alarmes e métricas no **CloudWatch** integrados ao Auto Scaling | 📋 Planejado |
| **07** | `ansible/` | *(Inventário `aws_ec2`)* | Bootstrap do **Kubernetes (`kubeadm`)** nas EC2 privadas + acesso ao `kube-apiserver` via **SSM Port Forwarding (`6443`)** | 📋 Planejado |

---

## 4. Decisões Técnicas que Mais Me Ensinaram Até Aqui

### Zero-Trust na Prática: Sem Porta 22 e Sem Bastion Host
Na stack `server/`, nenhuma instância EC2 tem IP público ou porta 22 aberta. O acesso administrativo acontece 100% pelo **AWS SSM Session Manager** — o agente `amazon-ssm-agent` sobe via `user_data` e fala de dentro para fora na porta HTTPS 443. Isso corta de cara a dor de cabeça de gerenciar chaves `.pem` espalhadas e manter Bastion Host exposto na internet.

### Patching Automatizado Sem Quebrar Produção no "Day 0"
Um detalhe bem prático que implementei na camada `server/` foi o **SSM Patch Manager** para a frota Debian usando blocos `dynamic` no Terraform (`ssm.patching.baseline.tf`). Em vez de aplicar qualquer atualização no dia em que sai, o baseline filtra apenas patches de segurança e usa janela de carência (`approve_after_days`), além de rodar com `max_concurrency = 1` e `max_errors = 0`. Os logs de auditoria vão direto para um bucket S3 (`logs-bucket-nsse`) cuja Bucket Policy só aceita `s3:PutObject` vindo da role da própria instância.

### Por Que Entrar em Mensageria Agora (`serverless/`)
No e-commerce real, em um pico como Black Friday, não faz sentido deixar o cliente travado na tela esperando emitir nota fiscal, enviar e-mail e atualizar estoque de forma síncrona. Por isso a próxima etapa que estou estudando e construindo na `serverless/` separa esse trabalho usando **SNS (fan-out)** + **SQS (filas desacopladas)** + **Dead Letter Queues (DLQ)** com *Redrive Policy* para investigar falhas sem perder pedidos — sempre lembrando que, com filas distribuídas, a aplicação precisa ser **idempotente** para lidar com mensagens duplicadas ou fora de ordem.

---

## 5. Meu Caderno de Estudos (`notes/`)

Conforme avanço nas camadas, mantenho uma pasta [`notes/`](https://github.com/guilermiii/nsse-iac/tree/main/notes) (estruturada para Obsidian) com minhas anotações pessoais, trade-offs e diagramas para revisitar depois:

| Anotação no GitHub | O que documentei lá |
| :--- | :--- |
| [Terraform & Boas Práticas](https://github.com/guilermiii/nsse-iac/blob/main/notes/terraform.md) | S3 `use_lockfile` vs. DynamoDB, variáveis/segredos, dependência de rede, provider TLS e `dynamic blocks` |
| [Redes na AWS](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-network.md) | CIDR, os 5 IPs reservados pela AWS por subnet, Multi-AZ, IGW vs. NAT Gateway |
| [Computação (EC2, ASG & SSM)](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-compute.md) | AMIs, Launch Templates, `instance_maintenance_policy`, IAM Instance Profile e SSM |
| [Patch Management com SSM](https://github.com/guilermiii/nsse-iac/blob/main/notes/patch-managing.md) | Patch Baselines customizadas, janela de carência, State Manager vs. Run Command e logs S3 |
| [Armazenamento na AWS](https://github.com/guilermiii/nsse-iac/blob/main/notes/storage.md) | Comparativo prático entre Instance Store, EBS (`gp3`/`io2`), EFS/FSx e S3 |
| [Mensageria e Filas](https://github.com/guilermiii/nsse-iac/blob/main/notes/aws-messaging.md) | Desacoplamento em picos, idempotência, DLQ + Redrive Policy e trade-offs entre SQS, SNS, EventBridge e Kafka |
