export interface ProjectCaseStudy {
  problem: string;
  decisions: string[];
  results: string[];
  diagramUrl?: string;
  diagramAlt?: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'cloud' | 'observability' | 'distributed';
  categoryLabel: string;
  footerLabel: string;
  description: string;
  metrics?: string;
  architecture: string[];
  tags: string[];
  githubUrl: string;
  githubLabel?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  status: 'Production' | 'Active Lab' | 'Complete' | 'In Progress';
  caseStudy: ProjectCaseStudy;
}

export type CredentialType = 'certification' | 'skill_badge';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  code: string;
  date: string;
  validity?: string;
  badgeUrl?: string;
  credlyUrl: string;
  skills: string[];
  type: CredentialType;
  badgeLevel?: string;
}

export interface PromotionStep {
  role: string;
  period: string;
  badge: string;
  badgeType: 'promotion' | 'initial';
  summary: string;
  highlights: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlight: string;
  promotions?: PromotionStep[];
  achievements?: string[];
  techStack: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
  details: string;
}

export interface HomelabInfo {
  server: string;
  cpu: string;
  cpuDetails: string;
  ram: string;
  ramDetails: string;
  motherboard: string;
  hypervisor: string;
  hypervisorDetails: string;
  network: string;
  focusTitle: string;
  focusDetails: string;
  workloads: string[];
  purpose: string;
}

export interface HeroHighlightCard {
  id: string;
  href: string;
  icon: 'shield' | 'cloud' | 'server';
  eyebrow: string;
  pill: string;
  title: string;
  description: string;
  ctaLabel: string;
  tags: string[];
}

export interface TelemetryFact {
  id: string;
  value: string;
  label: string;
  sub: string;
}

export interface EngineeringPillar {
  id: string;
  icon: 'shield' | 'cloud' | 'terminal' | 'server';
  badge: string;
  title: string;
  description: string;
  tags: string[];
}

export interface PipelineStep {
  id: number;
  name: string;
  phase: string;
  tool: string;
  description: string;
  highlights: string[];
  spec: {
    trigger: string;
    runner: string;
    compliance: string;
    output: string;
  };
}

const CREDLY_STANDARD_URL = 'https://www.credly.com/users/guilherme-souza.97d0f101/edit/badges/credly';
const CREDLY_ORACLE_URL = 'https://www.credly.com/users/guilherme-souza.97d0f101/badges/other';

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Guilherme de Souza',
    fullName: 'Guilherme de Souza Mizael de Morais',
    handle: 'guilermiii',
    avatar: '/images/guilherme-profile.webp',
    avatarFallback: '/images/guilherme-profile.jpg',
    title: 'DevOps Engineer & SRE | Infraestrutura Crítica & On-Premise',
    heroGreeting: 'Olá, eu sou Guilherme,',
    heroTitle: 'Pedreiro de .yaml',
    heroSubtitle: 'Cloud, DevOps & SRE, onpremise',
    heroDescription:
      'Foco em IA, Cloud, SRE e Devops com sólida experiência profissional em ambientes de missão crítica na Área da Saúde',
    headline: 'Confiabilidade, Automação IaC e Arquiteturas Híbridas & Cloud Native',
    location: 'Campo Belo – MG (Disponível para atuação presencial ou remota • Mudança e início imediato)',
    status: 'Operational',
    statusText: 'Disponível: Presencial ou Remoto • Início Imediato',
    email: 'guisouzaskill@gmail.com',
    linkedin: 'https://www.linkedin.com/in/guilherme--desouza/',
    github: 'https://github.com/guilermiii',
    credly: CREDLY_STANDARD_URL,
    credlyOracle: CREDLY_ORACLE_URL,
    credlyTotalBadges: 13,
    resumePdf: '/docs/curriculo-guilherme.pdf',
    bio: 'Oi, sou mineiro, estudante de Sistemas de Informação com formação prevista para 06/2027 e técnico em Informática pelo CEFET-MG (01/2023 – 12/2024). Tenho experiência prática em infraestrutura on-premise, atuando na sustentação, escalabilidade e disponibilidade de ambientes de missão crítica na área da saúde. Atualmente, busco uma oportunidade para trabalhar com o ecossistema Cloud Native e/ou Inteligência Artificial.',
  },

  homelab: {
    server: 'Servidor Bare-Metal Enterprise Homelab',
    motherboard: 'Placa-Mãe X99 Enterprise',
    cpu: 'Xeon E5-2682 v4',
    cpuDetails: '16 Cores / 32 Threads • 40MB Cache',
    ram: '64 GB DDR4 ECC',
    ramDetails: 'Quad-Channel Registered',
    hypervisor: 'Proxmox VE 8.x',
    hypervisorDetails: 'Kernel 6.8 PVE • KVM & LXC',
    network: '',
    focusTitle: 'Stress & Resiliência',
    focusDetails: 'Chaos Engineering & Kubeadm',
    workloads: [
      'Cluster Kubeadm (Kubernetes)',
      'Stack Observabilidade (Zabbix + Grafana)',
      'Veeam Backup & Disaster Recovery',
      'Windows Server & GLPI',
      'Docker & Retro-Games-Server',
      'Laboratório de Chaos Engineering & Resiliência',
      'Ansible',
      'Floci',
      'ArgoCD',
      'Jenkins',
      'Prometheus',
      'Linux',
    ],
    purpose:
      'Hobby e laboratório avançado de engenharia de confiabilidade, testes práticos sob estresse e validação de arquiteturas antes de deploy em nuvem.',
  } as HomelabInfo,

  telemetry: [
    {
      id: 'cefet',
      value: 'CEFET-MG',
      label: 'Técnico em Informática',
      sub: '01/2023 – 12/2024 • Concluído',
    },
    {
      id: 'unopar',
      value: 'UNOPAR',
      label: 'Bacharelado em Sistemas de Informação',
      sub: 'Previsão de conclusão: 06/2027',
    },
    {
      id: 'experience',
      value: '3+ Anos',
      label: '',
      sub: 'Ambientes de Missão Crítica em Saúde e Telecom',
    },
    {
      id: 'certifications',
      value: '5 Certificações',
      label: 'LFCA • 3x Oracle OCI • Magalu',
      sub: 'LFCA, 3x Oracle OCI (Infraestrutura e IA) e Magalu Cloud Fundamentos',
    },
  ] as TelemetryFact[],

  heroHighlights: [
    {
      id: 'onprem-ops',
      href: '#experience',
      icon: 'shield',
      eyebrow: 'TRAJETÓRIA & OPERAÇÃO',
      pill: 'RPO 24h ➔ 10m',
      title: 'Infraestrutura On-Premise & Operação 24/7',
      description:
        '2 promoções consecutivas na Unimed e 3+ anos sustentando ambientes críticos de virtualização, backup, monitoramento e redes corporativas.',
      ctaLabel: 'Ver Experiência',
      tags: ['Proxmox VE', 'Veeam', 'Zabbix 7', 'MikroTik', 'GLPI / ITIL'],
    },
    {
      id: 'cloud-iac',
      href: '#projects',
      icon: 'cloud',
      eyebrow: 'PROJETOS & DEEP-DIVES',
      pill: 'AWS EKS • OCI $0',
      title: 'Cloud, Kubernetes & Terraform IaC',
      description:
        'EKS Express + Estudo-AI (Floci & MCPs), cluster OCI OKE ARM64 com OIDC keyless e OCI Always Free Monitor cobrindo 19 recursos.',
      ctaLabel: 'Explorar Projetos',
      tags: ['Terraform', 'Amazon EKS', 'OCI OKE', 'Karpenter', 'Prometheus'],
    },
    {
      id: 'lab-certs',
      href: '#certifications',
      icon: 'server',
      eyebrow: 'CREDENCIAIS & LAB',
      pill: '13 Badges • Xeon 64GB',
      title: 'Certificações & Homelab Bare-Metal',
      description:
        'Certificações LFCA, OCI, GCP K8s e Cisco somadas a um servidor físico Xeon 16c/32t com 64 GB ECC para laboratórios de resiliência.',
      ctaLabel: 'Ver Certificações',
      tags: ['LFCA', 'Proxmox VE 8', 'Kubeadm', 'Docker', 'Chaos Eng'],
    },
  ] as HeroHighlightCard[],

  engineeringPillars: [
    {
      id: 'sre-resilience',
      icon: 'shield',
      badge: 'SRE & RESILIÊNCIA',
      title: 'Alta Confiabilidade 24/7',
      description: 'Sustentação ininterrupta de missão crítica, failover e redução de RPO de 24h para 10 min.',
      tags: ['SLA 99.99%', 'RPO 10m', 'Chaos Eng'],
    },
    {
      id: 'cloud-k8s',
      icon: 'cloud',
      badge: 'CLOUD NATIVE & K8S',
      title: 'Multi-Cloud & Clusters',
      description: 'Arquiteturas resilientes na AWS (EKS + Karpenter), OCI (OKE ARM64) e GCP (GKE) com Docker Multi-Arch.',
      tags: ['AWS EKS', 'OCI OKE', 'GCP', 'Karpenter'],
    },
    {
      id: 'iac-automation',
      icon: 'terminal',
      badge: 'GITOPS & AUTOMAÇÃO',
      title: '100% IaC Declarativo',
      description: 'Infraestrutura automatizada de ponta a ponta via Terraform modular, OIDC keyless e CI/CD sem drift manual.',
      tags: ['Terraform', 'OIDC CI/CD', 'GitOps'],
    },
    {
      id: 'baremetal-homelab',
      icon: 'server',
      badge: 'HOMELAB ENTERPRISE',
      title: 'Xeon 32T • 64GB ECC',
      description: 'Servidor bare-metal próprio com Proxmox VE 8, cluster kubeadm, Zabbix, Grafana, Veeam, Windows Server, GLPI e Docker.',
      tags: ['Proxmox VE', 'Cluster Kubeadm', 'Docker'],
    },
  ] as EngineeringPillar[],

  projects: [
    {
      id: 'eks-express',
      title: 'EKS Express — Amazon EKS Modular & Karpenter',
      category: 'cloud',
      categoryLabel: 'Cloud & IaC • AWS',
      footerLabel: 'Terraform Modular (2 Stacks)',
      description:
        'Infraestrutura modular em Terraform para Amazon EKS v1.35 Multi-AZ com autoscaling Karpenter v1, borda AWS WAFv2, External DNS (Cloudflare) e observabilidade gerenciada (AMP + AMG).',
      metrics: '2 Stacks Isoladas | Karpenter v1 | WAFv2 + AMP/AMG',
      architecture: ['Amazon EKS', 'Terraform', 'Karpenter v1', 'AWS WAFv2', 'Cloudflare DNS', 'Managed Prometheus'],
      tags: ['AWS', 'EKS', 'Terraform', 'Karpenter', 'WAFv2', 'Observability'],
      githubUrl: 'https://github.com/guilermiii/eks-express',
      status: 'Complete',
      caseStudy: {
        problem:
          'Provisionar um cluster Amazon EKS pronto para produção com rede Multi-AZ, segurança de borda, autoscaling inteligente e observabilidade em um único state gera acoplamento e falhas na inicialização dos providers Kubernetes/Helm.',
        decisions: [
          'Separação em 2 stacks independentes (01-foundation e 02-platform) com remote state S3 e state locking nativo via use_lockfile = true.',
          'Módulos puros e reutilizáveis em modules/ (network, eks, security-waf, eks-addons, karpenter, monitoring) sem backend acoplado.',
          'Karpenter v1 via Helm OCI com EC2NodeClass e NodePool para provisionamento rápido de nós sob demanda.',
          'Proteção de borda com AWS WAFv2 (geo-blocking e Managed Rules) + Amazon Managed Prometheus (AMP) e Managed Grafana (AMG).',
        ],
        results: [
          'Deploy completo do ambiente produtivo em apenas 2 execuções do Terraform, seguindo a recomendação oficial da HashiCorp.',
          'Topologia de rede e arquitetura documentadas em diagramas interativos (draw.io + SVG).',
          'Zero acoplamento entre infraestrutura base AWS e add-ons in-cluster.',
        ],
        diagramUrl: '/images/projects/eks-express-architecture.svg',
        diagramAlt: 'Diagrama de arquitetura do EKS Express com VPC Multi-AZ, Amazon EKS, Karpenter, WAFv2 e AMP/AMG',
      },
    },
    {
      id: 'iac-oci',
      title: 'IaC OCI — OKE ARM64 Ampere & GitOps Keyless',
      category: 'cloud',
      categoryLabel: 'Cloud & IaC • OCI',
      footerLabel: 'OIDC Keyless + $0 Always Free',
      description:
        'Cluster Kubernetes OKE Basic em ARM64 Ampere A1 na Oracle Cloud ($0 Always Free 2026), com autenticação keyless via OIDC Token Exchange, Hub VPN WireGuard e NFSv4 privado.',
      metrics: '$0 Always Free | OIDC Keyless | OKE ARM64 + WireGuard',
      architecture: ['Oracle Cloud OCI', 'OKE ARM64', 'Terraform', 'OIDC GitHub Actions', 'WireGuard VPN', 'Ingress-Nginx'],
      tags: ['OCI', 'Kubernetes', 'ARM64', 'Terraform', 'OIDC', 'WireGuard'],
      githubUrl: 'https://github.com/guilermiii/iac-oci',
      status: 'Production',
      caseStudy: {
        problem:
          'Manter um cluster Kubernetes real em nuvem com custo estritamente zero ($0), sem expor chaves estáticas (.pem) em pipelines de CI/CD e sem cobrar acidentalmente por Load Balancers padrão de 100 Mbps.',
        decisions: [
          'Autenticação federada OIDC Token Exchange no GitHub Actions gerando tokens UPST efêmeros (60 min), eliminando chaves privadas estáticas.',
          'Stack dedicada k8s-addons/ com Terraform Helm provider aplicando travas obrigatórias de custo zero para Network Load Balancer ($0) e IP Público Reservado.',
          'Endpoint privado do OKE com acesso exclusivo via OCI Bastion Service + instância dedicada x86-vpn acumulando Hub WireGuard P2P e servidor NFSv4 privado (50 GB).',
        ],
        results: [
          'Operação 100% dentro da cota Always Free 2026 ($0/mês) com 150 GB de 200 GB utilizados.',
          'CI/CD seguro sem credenciais permanentes e state de add-ons desacoplado da infra raiz.',
          'Persistência compartilhada privada via NFSv4 restrita por NSG e iptables à subnet dos workers.',
        ],
        diagramUrl: '/images/projects/iac-oci-architecture.svg',
        diagramAlt: 'Diagrama de arquitetura OCI Always Free 2026 com OKE Basic Cluster ARM64, WireGuard VPN e NFSv4',
      },
    },
    {
      id: 'monitoring-always-free-oci',
      title: 'Monitoring Always Free OCI',
      category: 'observability',
      categoryLabel: 'Observabilidade & FinOps',
      footerLabel: 'FastAPI + Redis + Prometheus',
      description:
        'Dashboard conteinerizado para auditoria contínua, projeção de burn-rate e detecção de recursos órfãos (discos e IPs) na Oracle Cloud Always Free, com cache < 3ms e Privacy Mode.',
      metrics: 'Latência < 3ms (Redis) | 53 Testes | Privacy Mode + Probes',
      architecture: ['FastAPI', 'React 18', 'Redis 7', 'Prometheus', 'Nginx', 'Docker Compose'],
      tags: ['OCI', 'Redis', 'FastAPI', 'Prometheus', 'FinOps', 'Kubernetes'],
      githubUrl: 'https://github.com/guilermiii/monitoring-always-free-oci',
      status: 'Production',
      caseStudy: {
        problem:
          'Monitorar manualmente limites da OCI Always Free (200 GB de volumes, 4 OCPUs ARM, IPs reservados, Autonomous DB e cota de 3.000 req/min de API) expõe a tenancy a cobranças acidentais por recursos órfãos.',
        decisions: [
          'Padrão Stale-While-Revalidate: worker assíncrono coleta a API OCI em background e popula o Redis 7, garantindo respostas REST abaixo de 3ms.',
          'Observabilidade nativa para Kubernetes com endpoints /livez, /readyz, /startupz e exportação /metrics para Prometheus.',
          'Modo Portfólio (Privacy Mode) anonimizando OCIDs e IPs para visitantes, aliado a autenticação administrativa JWT HttpOnly com rate limiting adaptativo no Redis.',
        ],
        results: [
          '53 testes automatizados passando no backend (Pytest) com OpenAPI/Swagger 100% tipado em Pydantic v2.',
          'Prevenção proativa de throttling com rastreamento diário de chamadas de API OCI no Redis.',
          'Detecção automática de Boot/Block Volumes desvinculados e IPs reservados ociosos.',
        ],
        diagramUrl: '/images/monitoring-always-free-oci-architecture.svg',
        diagramAlt: 'Diagrama de arquitetura do OCI Always Free Monitor com FastAPI, Redis 7, React 18, Prometheus e OCI APIs',
      },
    },
    {
      id: 'nsse-iac',
      title: 'NSSE IaC — E-commerce na AWS (Terraform + K8s)',
      category: 'cloud',
      categoryLabel: 'Cloud & IaC • AWS',
      footerLabel: 'Em Evolução (3/7 Stacks + K8s Alvo)',
      description:
        'Projeto prático em desenvolvimento passo a passo na AWS com Terraform (> 1.11): rede Multi-AZ, EC2 privadas via SSM, Patch Management automatizado e evolução para mensageria, bancos gerenciados e cluster Kubernetes (kubeadm + Ansible).',
      metrics: '3/7 Stacks Concluídas | SSM Patching | Alvo K8s kubeadm',
      architecture: ['AWS Multi-AZ', 'Terraform > 1.11', 'AWS SSM & Patching', 'Auto Scaling', 'S3 Lockfile', 'Ansible kubeadm'],
      tags: ['AWS', 'Terraform', 'Zero-Trust', 'SSM Patching', 'IaC', 'Kubernetes'],
      githubUrl: 'https://github.com/guilermiii/nsse-iac',
      status: 'In Progress',
      caseStudy: {
        problem:
          'Construir do zero, na mão, uma infraestrutura AWS completa para um e-commerce real evitando state monolítico, porta 22 aberta, Bastion Hosts e patching manual em servidores Linux.',
        decisions: [
          'Segregação em 7 camadas independentes com state remoto S3 e state locking nativo (use_lockfile = true), já com backend/, network/ e server/ concluídos e serverless/ em andamento.',
          'Acesso Zero-Trust via AWS SSM Session Manager (sem porta 22/SSH) e Patch Management automatizado para Debian com janela de carência e logs restritos no S3 (logs-bucket-nsse).',
          'Arquitetura final alvo com Route 53 + CloudFront + WAF + ELB, cluster Kubernetes (kubeadm via Ansible), Aurora, DocumentDB e mensageria assíncrona (SNS fan-out -> SQS + DLQ + SES).',
        ],
        results: [
          '3 camadas produtivas já codificadas manualmente (backend, network e server) com módulo reutilizável de EC2 (Launch Template + ASG).',
          'Caderno técnico próprio em notes/ com 6 guias detalhados de estudo (Terraform, Redes, EC2/SSM, Patching, Storage e Mensageria).',
          '4 diagramas SVG documentando arquitetura final alvo, estado atual, pipeline de provisionamento e fluxo de patching.',
        ],
        diagramUrl: '/images/nsse/nsse-target-architecture.svg',
        diagramAlt: 'Diagrama da arquitetura final alvo do NSSE na AWS com Borda, Kubernetes kubeadm, Bancos e Mensageria',
      },
    },
    {
      id: 'cap-acid-base-lab',
      title: 'Estudo Teorema CAP, ACID & BASE (FlashSale Chaos + Mini Ledger)',
      category: 'distributed',
      categoryLabel: 'Sistemas Distribuídos & SRE',
      footerLabel: 'Java 25 • PostgreSQL ACID vs Redis BASE + Toxiproxy',
      description:
        'Estudo prático complementar unindo dois laboratórios em Java 25, PostgreSQL 16, Redis e Toxiproxy: comparação empírica entre consistência forte (CP/ACID) e disponibilidade eventual (AP/BASE) sob falhas de rede, junto a um motor bancário append-only com partidas dobradas e prevenção determinística de deadlocks.',
      metrics: 'Toxiproxy Chaos | CP/ACID vs AP/BASE | 30/30 Testes • Zero Deadlock',
      architecture: ['Java 25', 'Spring Boot', 'PostgreSQL 16', 'Redis', 'Toxiproxy', 'Prometheus'],
      tags: ['CAP Theorem', 'ACID & BASE', 'Chaos Engineering', 'PostgreSQL', 'Java 25'],
      githubUrl: 'https://github.com/guilermiii/lab-CAP-flash-sale-chaos',
      githubLabel: 'FlashSale Chaos (CAP)',
      secondaryGithubUrl: 'https://github.com/guilermiii/ACID-lab-mini-ledger',
      secondaryGithubLabel: 'Mini Ledger (ACID)',
      status: 'Active Lab',
      caseStudy: {
        problem:
          'Demonstrar na prática como sistemas distribuídos e transacionais se complementam sob alta concorrência, partições de rede e retentativas HTTP — contrastando consistência forte (ACID/CP) com disponibilidade eventual (BASE/AP) e eliminando double-spending e deadlocks.',
        decisions: [
          'FlashSale Chaos Lab (CP vs AP): fluxo de compra crítico (CP) com lock pessimista no PostgreSQL (SELECT ... FOR UPDATE) falhando rápido com 503 RFC 7807 sob partição, contra vitrine (AP/BASE) lendo exclusivamente do Redis (< 15ms) com cálculo de Drift Δ sob injeção de falhas via Toxiproxy.',
          'Mini Ledger Core Banking (ACID): contabilidade por partidas dobradas em tabela append-only (ledger_entries) sem UPDATE/DELETE, garantindo soma algébrica rigorosamente zero e precisão monetária em centavos inteiros (BIGINT).',
          'Prevenção determinística de deadlocks ordenando IDs de carteiras em ordem ascendente (ORDER BY wallet_id ASC) ao adquirir PESSIMISTIC_WRITE + persistência atômica de Idempotency-Key na mesma transação.',
        ],
        results: [
          'Zero venda duplicada e zero double-spending sob concorrência extrema com Java Virtual Threads.',
          '30/30 testes automatizados (JUnit 5) validando concorrência, idempotência e conciliação contábil.',
          'Telemetria completa via Micrometer/Prometheus, Kubernetes Probes e ambientes reproduzíveis via Docker Compose.',
        ],
        diagramUrl: '/images/cap-acid-base-architecture.svg',
        diagramAlt:
          'Diagrama de arquitetura do Estudo Teorema CAP, ACID & BASE com Java 25, Toxiproxy, PostgreSQL 16 (CP/ACID) e Redis (AP/BASE)',
      },
    },
  ] as Project[],

  certifications: [
    {
      id: 'lfca',
      title: 'LFCA: Linux Foundation Certified IT Associate',
      issuer: 'The Linux Foundation',
      code: 'LF-2026',
      date: '10/2026',
      validity: 'Válido até 07/10/2028',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['Linux Kernel & CLI', 'System Administration', 'Network Architecture', 'Storage & Security', 'Cloud Fundamentals'],
      type: 'certification',
      badgeLevel: 'Exame Oficial Proctored',
    },
    {
      id: 'oci-foundations',
      title: 'Oracle Cloud Infrastructure Certified Foundations Associate',
      issuer: 'Oracle',
      code: 'OCI-FA-2024',
      date: '2024',
      validity: 'Credencial Oficial Ativa',
      credlyUrl: CREDLY_ORACLE_URL,
      skills: ['OCI Core Services', 'VCN & Networking', 'IAM & Security', 'Autonomous Database', 'Storage & Compute'],
      type: 'certification',
      badgeLevel: 'Certificação Oficial Associate',
    },
    {
      id: 'oci-ai',
      title: 'Oracle Cloud Infrastructure Certified AI Foundations Associate',
      issuer: 'Oracle',
      code: 'OCI-AI-2024',
      date: '2024',
      validity: 'Credencial Oficial Ativa',
      credlyUrl: CREDLY_ORACLE_URL,
      skills: ['AI & ML Foundations', 'OCI AI Services', 'Generative AI Concepts', 'Data Science Workflows'],
      type: 'certification',
      badgeLevel: 'Certificação Oficial Associate',
    },
    {
      id: 'oracle-agentic-ai',
      title: 'Oracle Agentic AI Foundations Associate',
      issuer: 'Oracle',
      code: 'AGENTIC-AI-2024',
      date: '2024',
      validity: 'Credencial Oficial Ativa',
      credlyUrl: CREDLY_ORACLE_URL,
      skills: ['Autonomous Agents', 'LLM Orchestration', 'Multi-Agent Workflows', 'Tool Integration'],
      type: 'certification',
      badgeLevel: 'Certificação Oficial Associate',
    },
    {
      id: 'magalu-cloud-fundamentos',
      title: 'Magalu Cloud Fundamentos',
      issuer: 'Magalu Cloud',
      code: 'MGC-FUND',
      date: '2026',
      validity: 'Credencial Oficial Ativa',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['Cloud Computing', 'Virtual Machines & VPC', 'Object Storage', 'Cloud Soberana BR', 'IAM'],
      type: 'certification',
      badgeLevel: 'Certificação Oficial Fundamentos',
    },
    {
      id: 'gcp-k8s-deploy',
      title: 'Deploy Kubernetes Applications on Google Cloud',
      issuer: 'Google Cloud',
      code: 'GCP-K8S-DEP',
      date: '11/2026',
      validity: 'Selo Oficial Conquistado',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['Google Kubernetes Engine (GKE)', 'Docker Containers', 'Kubectl CLI', 'Continuous Delivery', 'Microservices'],
      type: 'skill_badge',
      badgeLevel: 'Skill Badge Hands-On (GKE)',
    },
    {
      id: 'gcp-k8s-manage',
      title: 'Manage Kubernetes in Google Cloud',
      issuer: 'Google Cloud',
      code: 'GCP-K8S-MNG',
      date: '11/2026',
      validity: 'Selo Oficial Conquistado',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['GKE Multi-Cluster', 'Workload Optimization', 'Cluster Autoscaling', 'Observability'],
      type: 'skill_badge',
      badgeLevel: 'Skill Badge Hands-On (GKE)',
    },
    {
      id: 'gcp-secure-net',
      title: 'Build a Secure Google Cloud Network',
      issuer: 'Google Cloud',
      code: 'GCP-NET-SEC',
      date: '10/2026',
      validity: 'Selo Oficial Conquistado',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['Cloud VPC', 'Firewall Rules', 'Private Google Access', 'Cloud Armor', 'Zero-Trust Network'],
      type: 'skill_badge',
      badgeLevel: 'Skill Badge Hands-On (VPC)',
    },
    {
      id: 'gcp-load-balancing',
      title: 'Implement Load Balancing on Compute Engine',
      issuer: 'Google Cloud',
      code: 'GCP-LB',
      date: '10/2026',
      validity: 'Selo Oficial Conquistado',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['HTTP(S) Load Balancer', 'High Availability', 'Traffic Distribution', 'Compute Engine'],
      type: 'skill_badge',
      badgeLevel: 'Skill Badge Hands-On (Traffic)',
    },
    {
      id: 'cisco-cyber',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco',
      code: 'CISCO-SEC',
      date: '08/2026',
      validity: 'Selo Oficial Conquistado',
      credlyUrl: CREDLY_STANDARD_URL,
      skills: ['Threat Detection', 'Network Defense', 'Data Privacy', 'Security Compliance'],
      type: 'skill_badge',
      badgeLevel: 'Academy Digital Badge',
    },
  ] as Certification[],

  experience: [
    {
      company: 'Unimed Cooperativa de Trabalho Médico – Campo Belo/MG',
      role: 'Analista de TI (Trajetória com 2 Promoções Consecutivas)',
      period: '02/2025 – 25/08/2026 • 1 ano 7 meses',
      location: 'Campo Belo – MG',
      highlight:
        'Crescimento acelerado na maior cooperativa médica da região: 2 promoções consecutivas por mérito técnico e sustentação ininterrupta 24/7 para mais de 140 hospitais, clínicas, laboratórios e médicos credenciados.',
      promotions: [
        {
          role: 'Analista de TI',
          period: '04/2026 – 25/08/2026',
          badge: '2ª Promoção por Mérito (Abril)',
          badgeType: 'promotion',
          summary:
            'Otimização de recursos em servidores virtualizados, gestão de ativos e fornecedores, licenciamento e governança de TI.',
          highlights: [
            'Implantação e customização da stack de monitoramento Zabbix 7 LTS para telemetria em tempo real de servidores, switches e serviços críticos.',
            'Otimização avançada de máquinas virtuais e alocação dinâmica de recursos computacionais nos clusters de virtualização.',
            'Planejamento, homologação e liderança técnica no projeto de renovação e padronização de 70% de todo o parque de microcomputadores da Unimed.',
            'Auditoria técnica, conformidade e otimização de licenciamento Microsoft em escala corporativa.',
            'Gerenciamento técnico de parceiros estratégicos, fornecedores de tecnologia, controle de SLAs e apoio consultivo à DPO em conformidade LGPD.',
            'Sustentação ininterrupta 24/7 de sistemas hospitalares e APIs on-premises para mais de 140 hospitais, clínicas, laboratórios e médicos credenciados.',
          ],
        },
        {
          role: 'Analista de Infraestrutura de Redes',
          period: '04/2025 – 03/2026',
          badge: '1ª Promoção por Mérito',
          badgeType: 'promotion',
          summary: 'Virtualização Proxmox/Hyper-V, Veeam Backup RPO 10m, engenharia de redes corporativas e perímetro.',
          highlights: [
            'Redução do RPO (Recovery Point Objective) de 24 horas para 10 minutos em sistemas críticos de autorização e gestão médica.',
            'Implantação e gestão corporativa do Veeam Backup & Replication em todos os servidores críticos com testes semanais de restore e runbooks.',
            'Migração e modernização de servidores legados VMware para clusters virtualizados Proxmox VE e Hyper-V de alta disponibilidade.',
            'Projeto, especificação e execução de cabeamento estruturado, switches gerenciados L2/L3 com VLANs e Wi-Fi corporativo UniFi no novo Centro Médico Unimed.',
            'Criação e administração de túneis VPN IPsec site-to-site e client-to-site com MikroTik RouterOS.',
            'Implantação e administração de proxy-reverso para publicação segura de sistemas e APIs internas.',
            'Implantação e gestão de proteção de endpoints com solução EDR/XDR no parque corporativo.',
          ],
        },
        {
          role: 'Auxiliar de TI',
          period: '02/2025 – 03/2025',
          badge: 'Ingresso na Empresa (2 meses)',
          badgeType: 'initial',
          summary: 'Suporte técnico aos cooperados, auditoria de inventário, implantação do GLPI e governança ITIL.',
          highlights: [
            'Implantação e parametrização completa da plataforma GLPI estruturada com framework ITIL, catálogos de serviço e SLAs rígidos.',
            'Inventário minucioso de ativos de hardware e licenças de software, identificando gargalos e oportunidades de modernização.',
            'Atendimento ágil a chamados de suporte técnico para usuários internos e prestadores externos da cooperativa.',
          ],
        },
      ],
      techStack: [
        'Zabbix 7 LTS',
        'Proxmox VE',
        'VMware ESXi',
        'Hyper-V',
        'Veeam Backup & Replication',
        'MikroTik RouterOS',
        'UniFi Enterprise',
        'Switches L2/L3 Gerenciados',
        'VLANs',
        'Proxy-Reverso',
        'GLPI / ITIL',
        'Microsoft 365',
        'EDR/XDR',
        'Linux Server',
        'LGPD',
      ],
    },
    {
      company: 'Stratus Telecomunicações – Campo Belo/MG',
      role: 'Analista de Telecomunicações Interno',
      period: '03/2023 – 12/2024 • 1 ano 10 meses',
      location: 'Campo Belo – MG',
      highlight:
        'Primeira experiência em telecomunicações, atuando no suporte técnico interno e diagnóstico remoto de redes de fibra óptica e rádio.',
      achievements: [
        'Atendimento e diagnóstico remoto para clientes residenciais e corporativos em conexões de fibra óptica (EPON/GPON) e rádio.',
        'Apoio técnico às equipes externas de campo na identificação de falhas como atenuação óptica, looping de rede, queda de sinal e configuração de roteadores e hotspots.',
        'Acompanhamento de incidentes e rompimentos de fibra, acionando a equipe de campo e apoiando a normalização dentro dos prazos de atendimento.',
      ],
      techStack: ['Redes EPON / GPON', 'Fibra Óptica', 'Roteamento IP', 'Diagnóstico de Redes', 'Suporte Técnico', 'Telecom'],
    },
  ] as Experience[],

  education: [
    {
      id: 'unopar',
      institution: 'Universidade Norte do Paraná (UNOPAR)',
      degree: 'Bacharelado em Sistemas de Informação',
      period: '2024 – 1º Semestre de 2027 (Previsão)',
      status: 'Cursando (Previsão no 1º Semestre de 2027 • Cursará o Último Período)',
      details:
        'Formação superior com ênfase em Engenharia de Software, Arquitetura de Sistemas Distribuídos, Redes, Governança de TI e Banco de Dados.',
    },
    {
      id: 'cefet',
      institution: 'Centro Federal de Educação Tecnológica (CEFET)',
      degree: 'Curso Técnico em Informática',
      period: '2023 – 2024',
      status: 'Concluído',
      details:
        'Formação técnica sólida em Redes de Computadores, Sistemas Operacionais, Arquitetura de Hardware e Manutenção de Infraestrutura. Carga Horária: 1.320 horas.',
    },
  ] as Education[],

  skills: [
    {
      category: 'Cloud & Virtualização',
      items: ['Amazon Web Services (AWS)', 'Oracle Cloud (OCI)', 'Google Cloud (GCP)', 'Floci', 'Proxmox VE', 'VMware ESXi', 'Hyper-V'],
    },
    {
      category: 'Contêineres & Orquestração',
      items: ['Kubernetes (EKS/Kubeadm)', 'Karpenter', 'Docker & Buildx', 'Docker Compose', 'Podman', 'Helm'],
    },
    {
      category: 'IaC & Automação CI/CD',
      items: ['Terraform', 'OIDC Keyless CI/CD', 'Ansible', 'ArgoCD', 'Jenkins', 'GitHub Actions', 'Shell Script / Bash', 'Python'],
    },
    {
      category: 'Observabilidade & Confiabilidade',
      items: ['Zabbix 7 LTS', 'Prometheus', 'Grafana'],
    },
    {
      category: 'Redes & Segurança',
      items: ['MikroTik RouterOS', 'UniFi Enterprise', 'AWS WAFv2', 'VPN IPsec / WireGuard', 'VLAN & Subnetting', 'Proxy-Reverso', 'EDR/XDR'],
    },
    {
      category: 'Bare-Metal & Governança',
      items: ['Linux', 'Veeam Backup & Replication', 'Governança ITIL', 'GLPI Service Desk', 'Microsoft 365', 'LGPD'],
    },
  ],

  pipelineSteps: [
    {
      id: 1,
      name: 'Git Commit',
      phase: 'Source',
      tool: 'Git / Conventional Commits',
      description: 'Desenvolvimento padronizado com branches protegidas, Pull Requests revisados e histórico semântico auditável.',
      highlights: ['Branch Protection', 'Conventional Commits', 'PR Code Review'],
      spec: {
        trigger: "push / pull_request -> ['main']",
        runner: 'git-hooks (pre-commit)',
        compliance: 'signed-commits & linear-history',
        output: 'commit-sha imutável',
      },
    },
    {
      id: 2,
      name: 'Lint & Security Scan',
      phase: 'CI Validate',
      tool: 'GitHub Actions + Trivy + TFLint',
      description: 'Validação estática de código, testes automatizados (Vitest/Pytest/JUnit), linting de Terraform e auditoria de vulnerabilidades.',
      highlights: ['Testes Automatizados', 'IaC Lint & Validate', 'CVE Scan (Trivy)'],
      spec: {
        trigger: 'on: [push, pull_request]',
        runner: 'ubuntu-latest (OIDC)',
        compliance: 'zero-critical-cve & tsc --noEmit',
        output: 'sarif-security-report',
      },
    },
    {
      id: 3,
      name: 'Multi-Arch Build',
      phase: 'Package',
      tool: 'Docker Multi-Stage (Buildx)',
      description: 'Compilação otimizada para arquiteturas linux/amd64 e linux/arm64 (Ampere A1) com Nginx Alpine enxuto e não-root.',
      highlights: ['amd64 + arm64', 'Multi-Stage Alpine', 'Imagem < 30MB'],
      spec: {
        trigger: "branch == 'main' && tests == passed",
        runner: 'docker/setup-buildx-action',
        compliance: 'non-root-user & healthcheck',
        output: 'oci-image-manifest (multi-arch)',
      },
    },
    {
      id: 4,
      name: 'Container Registry',
      phase: 'Artifact',
      tool: 'Docker Hub / OCI Registry / GHCR',
      description: 'Publicação de imagens versionadas por SHA e tag semântica com rastreabilidade completa entre código e artefato.',
      highlights: ['Tags Imutáveis (SHA)', 'Autenticação OIDC', 'Provenance'],
      spec: {
        trigger: 'post-build-push',
        runner: 'github-hosted-runner',
        compliance: 'immutable-digest-pinning',
        output: 'devguina/site-portifolio:latest',
      },
    },
    {
      id: 5,
      name: 'IaC & GitOps CD',
      phase: 'Delivery',
      tool: 'Terraform (OIDC) & Helm',
      description: 'Provisionamento declarativo em AWS EKS / OCI OKE com remote state locking nativo e autenticação federada sem chaves estáticas.',
      highlights: ['OIDC Token Exchange', 'S3/OCI State Lock', 'Zero Manual Drift'],
      spec: {
        trigger: 'terraform plan -> apply (main)',
        runner: 'oidc-keyless-session (60m TTL)',
        compliance: 'use_lockfile=true & least-privilege',
        output: 'infra-state-synced',
      },
    },
    {
      id: 6,
      name: 'K8s Production',
      phase: 'Runtime',
      tool: 'Amazon EKS / OCI OKE ARM64',
      description: 'Execução de workloads em subnets privadas com Liveness/Readiness probes, Ingress Controller e autoscaling via Karpenter/HPA.',
      highlights: ['Subnets Privadas', 'K8s Probes (/livez)', 'Autoscaling'],
      spec: {
        trigger: 'rolling-update (zero-downtime)',
        runner: 'arm64-ampere / eks-karpenter',
        compliance: 'network-policies & wafv2-edge',
        output: 'pods 100% Ready',
      },
    },
    {
      id: 7,
      name: 'Observability & SLA',
      phase: 'Telemetry',
      tool: 'Prometheus + Grafana + Zabbix',
      description: 'Coleta contínua de métricas (/metrics), dashboards de saturação, alertas de burn-rate e validação de SLO/SLA 99.99%.',
      highlights: ['Scrape /metrics', 'Alertas Proativos', 'SLA 99.99%'],
      spec: {
        trigger: 'scrape_interval: 15s',
        runner: 'prometheus / amp + grafana',
        compliance: 'slo-error-budget-tracking',
        output: 'webhook-ops-alerting',
      },
    },
  ] as PipelineStep[],
};
