import type { Language } from '../context/LanguageContext';
import {
  PORTFOLIO_DATA,
  type Certification,
  type Education,
  type EngineeringPillar,
  type Experience,
  type HomelabInfo,
  type PipelineStep,
  type Project,
} from './portfolioData';

export const UI_STRINGS = {
  pt: {
    nav: {
      overview: 'Início',
      about: 'Sobre',
      projects: 'Projetos',
      experience: 'Sobre',
      skills: 'Stack',
      certifications: 'Credenciais',
      articles: 'Artigos',
      lab: 'Artigos',
      cv: 'Currículo',
      downloadCv: 'Baixar Currículo',
      contact: 'Artigos',
      lightMode: 'Ativar modo editorial claro',
      darkMode: 'Ativar modo escuro',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
    },
    hero: {
      availability: 'Disponível: Presencial ou Remoto • Início Imediato',
      greeting: 'Olá, eu sou Guilherme,',
      titleStart: 'Pedreiro de .yaml',
      titleHighlight: 'Cloud, DevOps & SRE, onpremise',
      ctaProjects: 'Ver Projetos',
      ctaCv: 'Baixar Currículo',
      credlyLabel: 'Credly (13 Badges)',
      terminalLabel: 'Artigos Técnicos',
      locationShort: 'Campo Belo – MG • Remoto / Presencial',
      portraitAlt: 'Foto profissional de Guilherme de Souza',
    },
    projects: {
      badge: 'projetos.',
      title: 'projetos.',
      description:
        'Case studies reais com foco em Infraestrutura como Código (Terraform), Kubernetes Multi-Cloud (AWS EKS & OCI OKE ARM64), Observabilidade e Sistemas Distribuídos — cada projeto documenta problema, decisões técnicas e impacto.',
      articleAvailable: 'Artigo Disponível',
      readArticle: 'Ler Artigo',
      filters: {
        all: 'Todos',
        cloud: 'Cloud & IaC',
        observability: 'Observabilidade',
        distributed: 'Sistemas Distribuídos',
      },
      viewCaseStudy: 'Ver Case Study',
      modalProblem: 'Contexto & Problema',
      modalDiagram: 'Diagrama de Arquitetura (Repositório Oficial)',
      modalOpenFull: 'Abrir em tela cheia',
      modalDecisions: 'Arquitetura & Decisões Técnicas',
      modalResults: 'Resultados & Impacto',
      modalStack: 'Stack Completa:',
      modalGithub: 'Explorar Código no GitHub',
    },
    experience: {
      badge: 'TRAJETÓRIA PROFISSIONAL & IMPACTO',
      title: 'Experiência Corporativa em Alta Criticidade',
      description:
        'Histórico comprovado em sustentação 24/7, modernização de infraestrutura legada e governança ITIL com rápido reconhecimento interno.',
      downloadCv: 'Baixar CV (PDF ABNT)',
      growthBanner: 'Trilha de Crescimento Interno: 2 Promoções Consecutivas por Mérito e Entregas Críticas',
      achievementsTitle: 'Principais Entregas e Resultados:',
      eduBadge: 'FORMAÇÃO ACADÊMICA & QUALIFICAÇÃO',
      eduTitle: 'Educação Superior & Técnica',
      eduDesc: 'Base acadêmica em computação e aperfeiçoamento contínuo em sistemas e infraestrutura.',
      languageLabel: 'Idioma:',
      languageValue: 'Inglês Técnico',
      languageDetail: 'Leitura fluente de documentações, RFCs, manuais e repositórios internacionais',
    },
    skills: {
      badge: 'ARSENAL TÉCNICO & DOMÍNIOS',
      title: 'Competências em Infraestrutura & Engenharia',
      description:
        'Tecnologias dominadas na prática diária de sustentação de missão crítica, automação IaC e arquiteturas em nuvem.',
      homelabBadge: 'Laboratório Físico Bare-Metal',
      cpuLabel: 'PROCESSAMENTO',
      ramLabel: 'MEMÓRIA RAM',
      virtLabel: 'VIRTUALIZAÇÃO',
      sreLabel: 'PROPÓSITO & SRE',
      workloadsTitle: 'Workloads & Práticas Executadas no Laboratório:',
    },
    certifications: {
      badge: 'VALIDAÇÃO PÚBLICA CREDLY (13 BADGES NO TOTAL)',
      title: 'Certificações Oficiais & Skill Badges',
      description:
        'Separação técnica entre exames formais da indústria e selos de validação prática (13 badges no Credly, incluindo credenciais Oracle).',
      profileBtn: 'Ver Perfil Completo no Credly',
      tabAll: 'Destaques no Portfólio',
      tabCert: 'Certificações Oficiais',
      tabBadge: 'Skill Badges Práticos',
      officialTitle: 'Certificações Oficiais da Indústria',
      officialDesc: 'Exames formais proctorados com emissão de títulos oficiais e códigos de validação criptográfica',
      officialCount: 'Exames Oficiais',
      badgesTitle: 'Skill Badges & Laboratórios Práticos',
      badgesDesc:
        'Validações hands-on em orquestração Kubernetes GKE, arquitetura de VPC, Load Balancing e Cibersegurança',
      badgesCount: 'Skill Badges',
      validatedSkills: 'Competências Validadas:',
      verifyCredly: 'Verificar no Credly',
    },
    pipeline: {
      badge: 'ESTEIRA DE ENTREGA CONTÍNUA & GITOPS',
      title: 'Pipeline de Automação & DevSecOps',
      description:
        'Clique nas etapas abaixo para inspecionar o fluxo padronizado desde o commit semântico até o deploy monitorado em Kubernetes.',
      stepOf: 'Etapa',
      of: 'de',
      toolLabel: 'Ferramenta / Padrão:',
      descTitle: 'Descrição Técnica:',
    },
    terminal: {
      badge: 'TERMINAL INTERATIVO AO VIVO',
      title: 'CLI de Simulação de Infraestrutura',
      description:
        'Explore comandos simulados de Kubernetes, planos Terraform, homelab e dados reais do portfólio.',
      reset: 'Resetar Terminal',
      quickActions: 'Ações Rápidas:',
      placeholder: 'Digite um comando (ex: help, projects, kubectl get nodes)...',
    },
    contact: {
      badge: 'COMUNICAÇÃO DIRETA & CONEXÃO',
      title: 'Vamos Conversar?',
      description:
        'Disponível para atuação presencial ou remota, com total disponibilidade para mudança e início imediato. Envie uma mensagem pelo formulário ou conecte-se diretamente.',
      copyEmail: 'Copiar e-mail',
      emailCopied: 'E-mail Copiado!',
      emailCopiedLive: 'Endereço copiado para a área de transferência.',
      directContact: 'Contato Direto',
      officialProfile: 'Perfil Oficial',
      repositories: 'Repositórios',
      badgesCount: '13 Badges',
      formTitle: 'Enviar Mensagem',
      formSubtitle: 'Resposta rápida para oportunidades, projetos ou consultoria técnica.',
      nameLabel: 'Nome',
      namePlaceholder: 'Seu nome completo',
      emailLabel: 'E-mail',
      emailPlaceholder: 'voce@empresa.com',
      messageLabel: 'Mensagem',
      messagePlaceholder: 'Conte um pouco sobre a vaga, equipe ou desafio técnico...',
      submitBtn: 'Enviar Mensagem',
      submittingBtn: 'Enviando...',
      successMsg: 'Mensagem pronta/enviada com sucesso! Obrigado pelo contato.',
      mailtoHint: 'Seu cliente de e-mail foi aberto com a mensagem preenchida. Você também pode copiar o e-mail acima.',
      errName: 'Informe seu nome (mínimo 2 caracteres).',
      errEmail: 'Informe um endereço de e-mail válido.',
      errMessage: 'Escreva uma mensagem com pelo menos 10 caracteres.',
      errSend: 'Não foi possível enviar pelo servidor. Abrindo seu cliente de e-mail...',
    },
    footer: {
      role: 'DevOps, SRE & Infra On-Premise',
      rights: 'Todos os direitos reservados.',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    nav: {
      overview: 'Home',
      about: 'About',
      projects: 'Projects',
      experience: 'About',
      skills: 'Stack',
      certifications: 'Credentials',
      articles: 'Articles',
      lab: 'Articles',
      cv: 'Resume',
      downloadCv: 'Download Resume',
      contact: 'Articles',
      lightMode: 'Switch to editorial light mode',
      darkMode: 'Switch to dark mode',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      availability: 'Available: On-site or Remote • Immediate Start',
      greeting: "Hi, I'm Guilherme,",
      titleStart: 'Pedreiro de .yaml',
      titleHighlight: 'Cloud, DevOps & SRE, onpremise',
      ctaProjects: 'View Projects',
      ctaCv: 'Download Resume',
      credlyLabel: 'Credly (13 Badges)',
      terminalLabel: 'Technical Articles',
      locationShort: 'Campo Belo, MG (Brazil) • Remote / On-site',
      portraitAlt: 'Professional portrait of Guilherme de Souza',
    },
    projects: {
      badge: 'projects.',
      title: 'projects.',
      description:
        'Real-world case studies focused on Infrastructure as Code (Terraform), Multi-Cloud Kubernetes (AWS EKS & OCI OKE ARM64), Observability, and Distributed Systems — documenting problem, architecture decisions, and impact.',
      articleAvailable: 'Article Available',
      readArticle: 'Read Article',
      filters: {
        all: 'All',
        cloud: 'Cloud & IaC',
        observability: 'Observability',
        distributed: 'Distributed Systems',
      },
      viewCaseStudy: 'View Case Study',
      modalProblem: 'Context & Problem',
      modalDiagram: 'Architecture Diagram (Official Repository)',
      modalOpenFull: 'Open full size',
      modalDecisions: 'Architecture & Technical Decisions',
      modalResults: 'Results & Impact',
      modalStack: 'Full Tech Stack:',
      modalGithub: 'Explore Code on GitHub',
    },
    experience: {
      badge: 'CAREER TRACK & OPERATIONAL IMPACT',
      title: 'High-Criticality Corporate Experience',
      description:
        'Proven track record in 24/7 operations, legacy infrastructure modernization, and ITIL governance with rapid internal promotions.',
      downloadCv: 'Download CV (PDF)',
      growthBanner: 'Internal Growth Track: 2 Consecutive Merit-Based Promotions',
      achievementsTitle: 'Key Deliverables & Results:',
      eduBadge: 'ACADEMIC BACKGROUND & QUALIFICATIONS',
      eduTitle: 'Higher & Technical Education',
      eduDesc: 'Academic foundation in Information Systems and continuous hands-on infrastructure engineering.',
      languageLabel: 'Language:',
      languageValue: 'Technical English',
      languageDetail: 'Fluent reading of technical documentation, RFCs, manuals, and international repositories',
    },
    skills: {
      badge: 'TECHNICAL ARSENAL & DOMAINS',
      title: 'Infrastructure & Engineering Skills',
      description:
        'Technologies applied daily in mission-critical operations, IaC automation, and cloud-native architectures.',
      homelabBadge: 'Bare-Metal Physical Lab',
      cpuLabel: 'COMPUTE',
      ramLabel: 'MEMORY',
      virtLabel: 'VIRTUALIZATION',
      sreLabel: 'FOCUS & SRE',
      workloadsTitle: 'Workloads & Hands-On Lab Practices:',
    },
    certifications: {
      badge: 'PUBLIC CREDLY VALIDATION (13 TOTAL BADGES)',
      title: 'Official Certifications & Skill Badges',
      description:
        'Clear separation between proctored industry exams and hands-on skill badges (13 total badges on Credly, including Oracle credentials).',
      profileBtn: 'View Full Credly Profile',
      tabAll: 'Featured Credentials',
      tabCert: 'Official Certifications',
      tabBadge: 'Hands-On Skill Badges',
      officialTitle: 'Official Industry Certifications',
      officialDesc: 'Proctored formal exams awarding official credentials and verifiable codes',
      officialCount: 'Official Exams',
      badgesTitle: 'Skill Badges & Hands-On Labs',
      badgesDesc: 'Practical labs in Kubernetes GKE orchestration, VPC security, Load Balancing, and Cybersecurity',
      badgesCount: 'Skill Badges',
      validatedSkills: 'Validated Skills:',
      verifyCredly: 'Verify on Credly',
    },
    pipeline: {
      badge: 'CONTINUOUS DELIVERY & GITOPS PIPELINE',
      title: 'Automation & DevSecOps Pipeline',
      description:
        'Click any stage below to inspect the standardized workflow from semantic commits to monitored Kubernetes production.',
      stepOf: 'Stage',
      of: 'of',
      toolLabel: 'Tool / Standard:',
      descTitle: 'Technical Overview:',
    },
    terminal: {
      badge: 'LIVE INTERACTIVE TERMINAL',
      title: 'Infrastructure Simulation CLI',
      description: 'Explore simulated Kubernetes, Terraform, homelab commands, and live portfolio data.',
      reset: 'Reset Terminal',
      quickActions: 'Quick Actions:',
      placeholder: 'Type a command (e.g., help, projects, kubectl get nodes)...',
    },
    contact: {
      badge: 'DIRECT COMMUNICATION & LINKS',
      title: "Let's Talk?",
      description:
        'Available for remote or on-site roles, open to relocation and immediate start. Send a message using the form or reach out directly.',
      copyEmail: 'Copy email',
      emailCopied: 'Email Copied!',
      emailCopiedLive: 'Email address copied to clipboard.',
      directContact: 'Direct Contact',
      officialProfile: 'Official Profile',
      repositories: 'Repositories',
      badgesCount: '13 Badges',
      formTitle: 'Send a Message',
      formSubtitle: 'Fast response for job opportunities, projects, or technical discussions.',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the role, team, or technical challenge...',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      successMsg: 'Message ready/sent successfully! Thank you for reaching out.',
      mailtoHint: 'Your email client has been opened with the pre-filled message. You can also copy the email above.',
      errName: 'Please enter your name (at least 2 characters).',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'Please write a message of at least 10 characters.',
      errSend: 'Could not submit via API. Opening your email client instead...',
    },
    footer: {
      role: 'DevOps, SRE & On-Premise Infra',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },
} as const;

const PORTFOLIO_DATA_EN: typeof PORTFOLIO_DATA = {
  ...PORTFOLIO_DATA,
  profile: {
    ...PORTFOLIO_DATA.profile,
    title: 'DevOps Engineer & SRE | Mission-Critical On-Premise & Cloud Infrastructure',
    heroGreeting: "Hi, I'm Guilherme,",
    heroTitle: 'Pedreiro de .yaml',
    heroSubtitle: 'Cloud, DevOps & SRE, onpremise',
    heroDescription:
      'Focused on AI, Cloud, SRE, and DevOps with solid professional experience in mission-critical healthcare environments.',
    headline: 'Reliability, IaC Automation, and Hybrid & Cloud-Native Architectures',
    location: 'Campo Belo, MG – Brazil (Available for Remote or On-Site • Open to Relocation & Immediate Start)',
    statusText: 'Available: Remote or On-Site • Immediate Start',
    bio: "Hi, I'm from Minas Gerais, Brazil — an Information Systems undergraduate (expected graduation 06/2027) and Technical Informatics graduate from CEFET-MG (01/2023 – 12/2024). I have hands-on experience in on-premise infrastructure, supporting availability, scalability, and 24/7 operations of mission-critical healthcare environments. I'm currently looking for opportunities in the Cloud Native and/or Artificial Intelligence ecosystem.",
  },
  homelab: {
    ...PORTFOLIO_DATA.homelab,
    server: 'Bare-Metal Enterprise Homelab Server',
    motherboard: 'X99 Enterprise Motherboard',
    network: '',
    focusTitle: 'Stress & Resilience',
    focusDetails: 'Chaos Engineering & Kubeadm',
    workloads: [
      'Kubeadm Kubernetes Cluster',
      'Observability Stack (Zabbix + Grafana)',
      'Veeam Backup & Disaster Recovery',
      'Windows Server & GLPI',
      'Docker & Retro-Games-Server',
      'Chaos Engineering & Resilience Lab',
      'Ansible',
      'Floci',
      'ArgoCD',
      'Jenkins',
      'Prometheus',
      'Linux',
    ],
    purpose:
      'Advanced reliability engineering homelab for stress testing, disaster recovery drills, and validating architectures before cloud deployment.',
  } as HomelabInfo,
  telemetry: [
    {
      id: 'cefet',
      value: 'CEFET-MG',
      label: 'Technical Degree in Informatics',
      sub: '01/2023 – 12/2024 • Completed',
    },
    {
      id: 'unopar',
      value: 'UNOPAR',
      label: 'B.Sc. in Information Systems',
      sub: 'Expected graduation: 06/2027',
    },
    {
      id: 'experience',
      value: '3+ Years',
      label: '',
      sub: 'Mission-Critical Environments in Healthcare & Telecom',
    },
    {
      id: 'certifications',
      value: '5 Certifications',
      label: 'LFCA • 3x Oracle OCI • Magalu',
      sub: 'LFCA, 3x Oracle OCI (Infrastructure & AI), and Magalu Cloud Fundamentals',
    },
  ],
  heroHighlights: [
    {
      id: 'onprem-ops',
      href: '#experience',
      icon: 'shield',
      eyebrow: 'TRACK RECORD & OPS',
      pill: 'RPO 24h ➔ 10m',
      title: 'On-Premise Infrastructure & 24/7 Ops',
      description:
        '2 consecutive merit-based promotions at Unimed and 3+ years supporting critical virtualization, backup, monitoring, and corporate networks.',
      ctaLabel: 'View Experience',
      tags: ['Proxmox VE', 'Veeam', 'Zabbix 7', 'MikroTik', 'GLPI / ITIL'],
    },
    {
      id: 'cloud-iac',
      href: '#projects',
      icon: 'cloud',
      eyebrow: 'PROJECTS & DEEP-DIVES',
      pill: 'AWS EKS • OCI $0',
      title: 'Cloud, Kubernetes & Terraform IaC',
      description:
        'EKS Express + Estudo-AI (Floci & MCPs), keyless OIDC OCI OKE ARM64 cluster, and OCI Always Free Monitor covering 19 resources.',
      ctaLabel: 'Explore Projects',
      tags: ['Terraform', 'Amazon EKS', 'OCI OKE', 'Karpenter', 'Prometheus'],
    },
    {
      id: 'lab-certs',
      href: '#certifications',
      icon: 'server',
      eyebrow: 'CREDENTIALS & LAB',
      pill: '13 Badges • Xeon 64GB',
      title: 'Certifications & Bare-Metal Homelab',
      description:
        'LFCA, OCI, GCP K8s, and Cisco credentials backed by a dedicated Xeon 16c/32t 64 GB ECC bare-metal server for resilience labs.',
      ctaLabel: 'View Certifications',
      tags: ['LFCA', 'Proxmox VE 8', 'Kubeadm', 'Docker', 'Chaos Eng'],
    },
  ],
  engineeringPillars: [
    {
      id: 'sre-resilience',
      icon: 'shield',
      badge: 'SRE & RESILIENCE',
      title: '24/7 High Reliability',
      description: 'Mission-critical operations, failover drills, and RPO reduction from 24h down to 10 minutes.',
      tags: ['SLA 99.99%', 'RPO 10m', 'Chaos Eng'],
    },
    {
      id: 'cloud-k8s',
      icon: 'cloud',
      badge: 'CLOUD NATIVE & K8S',
      title: 'Multi-Cloud & Clusters',
      description: 'Resilient architectures on AWS (EKS + Karpenter), OCI (OKE ARM64), and GCP (GKE) with Multi-Arch Docker.',
      tags: ['AWS EKS', 'OCI OKE', 'GCP', 'Karpenter'],
    },
    {
      id: 'iac-automation',
      icon: 'terminal',
      badge: 'GITOPS & AUTOMATION',
      title: '100% Declarative IaC',
      description: 'End-to-end automated infrastructure with modular Terraform, keyless OIDC, and zero manual drift.',
      tags: ['Terraform', 'OIDC CI/CD', 'GitOps'],
    },
    {
      id: 'baremetal-homelab',
      icon: 'server',
      badge: 'ENTERPRISE HOMELAB',
      title: 'Xeon 32T • 64GB ECC',
      description: 'Dedicated bare-metal server running Proxmox VE 8, kubeadm cluster, Zabbix, Grafana, Veeam, GLPI, and Docker.',
      tags: ['Proxmox VE', 'Kubeadm Cluster', 'Docker'],
    },
  ] as EngineeringPillar[],
  projects: [
    {
      ...PORTFOLIO_DATA.projects[0],
      categoryLabel: 'Cloud & IaC • AWS',
      footerLabel: 'Modular Terraform (2 Stacks)',
      description:
        'Modular Terraform infrastructure for Multi-AZ Amazon EKS v1.35 with Karpenter v1 autoscaling, AWS WAFv2 edge security, External DNS (Cloudflare), and managed observability (AMP + AMG).',
      metrics: '2 Isolated Stacks | Karpenter v1 | WAFv2 + AMP/AMG',
      caseStudy: {
        ...PORTFOLIO_DATA.projects[0].caseStudy,
        problem:
          'Provisioning a production-ready Amazon EKS cluster with Multi-AZ networking, edge WAF, autoscaling, and observability in a single Terraform state creates tight coupling and Kubernetes/Helm provider bootstrap failures.',
        decisions: [
          'Split into 2 isolated stacks (01-foundation and 02-platform) with S3 remote state and native state locking via use_lockfile = true.',
          'Pure reusable modules under modules/ (network, eks, security-waf, eks-addons, karpenter, monitoring) decoupled from backend configuration.',
          'Karpenter v1 deployed via Helm OCI with EC2NodeClass and NodePool for fast just-in-time node provisioning.',
          'Edge protection with AWS WAFv2 (geo-blocking & Managed Rules) plus Amazon Managed Prometheus (AMP) and Managed Grafana (AMG).',
        ],
        results: [
          'Complete production environment deployed in just 2 Terraform executions following HashiCorp best practices.',
          'Full network topology and architecture documented via interactive draw.io and SVG diagrams.',
          'Zero coupling between AWS base infrastructure and in-cluster Kubernetes add-ons.',
        ],
      },
    },
    {
      ...PORTFOLIO_DATA.projects[1],
      categoryLabel: 'Cloud & IaC • OCI',
      footerLabel: 'Keyless OIDC + $0 Always Free',
      description:
        'OKE Basic Kubernetes cluster on ARM64 Ampere A1 in Oracle Cloud ($0 Always Free 2026), featuring keyless OIDC Token Exchange CI/CD, WireGuard VPN hub, and private NFSv4 storage.',
      metrics: '$0 Always Free | Keyless OIDC | OKE ARM64 + WireGuard',
      caseStudy: {
        ...PORTFOLIO_DATA.projects[1].caseStudy,
        problem:
          'Running a real cloud Kubernetes cluster strictly at $0 cost without exposing static .pem keys in CI/CD pipelines or accidentally incurring charges from default 100 Mbps Load Balancers.',
        decisions: [
          'Federated OIDC Token Exchange in GitHub Actions issuing short-lived UPST tokens (60m), eliminating static private keys.',
          'Dedicated k8s-addons/ Terraform Helm stack enforcing zero-cost annotations for Network Load Balancer ($0) and reserved public IP.',
          'Private OKE API endpoint accessed exclusively via OCI Bastion Service, paired with an x86-vpn instance serving as WireGuard P2P hub and 50 GB private NFSv4 server.',
        ],
        results: [
          '100% compliant with Always Free 2026 quotas ($0/month) using 150 GB of 200 GB available storage.',
          'Keyless CI/CD pipeline with decoupled add-on state management.',
          'Private shared NFSv4 storage restricted via NSG and iptables to the worker private subnet.',
        ],
      },
    },
    {
      ...PORTFOLIO_DATA.projects[2],
      categoryLabel: 'Observability & FinOps',
      footerLabel: 'FastAPI + Redis + Prometheus',
      description:
        'Containerized dashboard for continuous auditing, burn-rate projection, and orphan resource detection (volumes & IPs) on OCI Always Free, with <3ms Redis cache and Privacy Mode.',
      metrics: '< 3ms Latency (Redis) | 53 Tests | Privacy Mode + Probes',
      caseStudy: {
        ...PORTFOLIO_DATA.projects[2].caseStudy,
        problem:
          'Manually tracking OCI Always Free limits (200 GB volumes, 4 ARM OCPUs, reserved IPs, Autonomous DB, and 3,000 req/min API quotas) risks unexpected billing from orphaned resources.',
        decisions: [
          'Stale-While-Revalidate pattern: asynchronous background worker scrapes OCI APIs into Redis 7, serving REST endpoints in under 3ms.',
          'Kubernetes-native observability with /livez, /readyz, /startupz probes and Prometheus /metrics export.',
          'Portfolio Privacy Mode anonymizing OCIDs and public IPs for unauthenticated visitors, paired with HttpOnly JWT admin auth and adaptive Redis rate limiting.',
        ],
        results: [
          '53 passing automated backend tests (Pytest) with 100% typed Pydantic v2 OpenAPI/Swagger docs.',
          'Proactive throttling prevention with daily UTC OCI API call tracking in Redis.',
          'Automated detection of unattached Boot/Block Volumes and idle reserved public IPs.',
        ],
      },
    },
    {
      ...PORTFOLIO_DATA.projects[3],
      title: 'NSSE IaC — AWS E-commerce Platform (Terraform + K8s)',
      categoryLabel: 'Cloud & IaC • AWS',
      footerLabel: 'In Progress (3/7 Stacks + K8s Target)',
      description:
        'Handcrafted AWS infrastructure built step-by-step with Terraform (> 1.11): Multi-AZ networking, private EC2 via SSM, automated Patch Management, evolving toward messaging, managed databases, and a kubeadm Kubernetes cluster.',
      metrics: '3/7 Stacks Done | SSM Patching | Target K8s kubeadm',
      caseStudy: {
        ...PORTFOLIO_DATA.projects[3].caseStudy,
        problem:
          'Building a complete AWS e-commerce infrastructure from scratch by hand while avoiding monolithic state files, open SSH port 22, Bastion Hosts, and manual OS patching.',
        decisions: [
          'Split into 7 isolated layers using native S3 state locking (use_lockfile = true), with backend/, network/, and server/ completed and serverless/ in progress.',
          'Bastionless Zero-Trust access via AWS SSM Session Manager plus automated Debian Patch Management with quarantine delay and least-privilege S3 audit logs.',
          'Target end-to-end architecture covering Route 53 + CloudFront + WAF + ELB, Ansible-bootstrapped kubeadm cluster, Aurora, DocumentDB, and SNS -> SQS/DLQ/SES messaging.',
        ],
        results: [
          '3 foundational layers already coded manually with a reusable EC2 module (Launch Template + ASG).',
          'Dedicated study notebook under notes/ with 6 technical guides (Terraform, Networking, Compute/SSM, Patching, Storage, and Messaging).',
          '4 SVG diagrams documenting target architecture, current implementation, provisioning order, and SSM patching flow.',
        ],
      },
    },
    {
      ...PORTFOLIO_DATA.projects[4],
      title: 'CAP Theorem, ACID & BASE Study (FlashSale Chaos + Mini Ledger)',
      categoryLabel: 'Distributed Systems & SRE',
      footerLabel: 'Java 25 • PostgreSQL ACID vs Redis BASE + Toxiproxy',
      description:
        'Complementary hands-on study uniting two Java 25, PostgreSQL 16, Redis, and Toxiproxy labs: empirical CP/ACID vs AP/BASE comparison under live network faults alongside an append-only double-entry banking ledger with deterministic deadlock prevention.',
      metrics: 'Toxiproxy Chaos | CP/ACID vs AP/BASE | 30/30 Tests • Zero Deadlock',
      githubLabel: 'FlashSale Chaos (CAP)',
      secondaryGithubLabel: 'Mini Ledger (ACID)',
      caseStudy: {
        ...PORTFOLIO_DATA.projects[4].caseStudy,
        problem:
          'Demonstrating empirically how distributed and transactional systems complement each other under heavy concurrency, network partitions, and HTTP retries—contrasting strong consistency (ACID/CP) with eventual availability (BASE/AP) while preventing double-spending and deadlocks.',
        decisions: [
          'FlashSale Chaos Lab (CP vs AP): critical purchase path (CP) uses PostgreSQL row-level pessimistic locking (SELECT ... FOR UPDATE) failing fast with RFC 7807 503 during partitions, contrasted with an AP/BASE Redis showcase (<15ms) tracking real-time Drift Δ under Toxiproxy faults.',
          'Mini Ledger Core Banking (ACID): immutable append-only double-entry bookkeeping (ledger_entries) with no UPDATE/DELETE, enforcing algebraic zero-sum integrity and integer-cent BIGINT precision.',
          'Deterministic deadlock prevention by acquiring PESSIMISTIC_WRITE locks in ascending wallet ID order (ORDER BY wallet_id ASC) paired with atomic Idempotency-Key persistence in the same COMMIT.',
        ],
        results: [
          'Zero double booking and zero double-spending under extreme concurrency with Java Virtual Threads.',
          '30/30 automated JUnit 5 tests verifying concurrency, idempotency, and ledger reconciliation.',
          'Full Micrometer/Prometheus telemetry, Kubernetes health probes, and reproducible Docker Compose labs.',
        ],
      },
    },
  ] as Project[],
  certifications: PORTFOLIO_DATA.certifications.map((cert) => ({
    ...cert,
    validity:
      cert.validity === 'Válido até 07/10/2028'
        ? 'Valid until 10/07/2028'
        : cert.validity === 'Credencial Oficial Ativa'
          ? 'Active Official Credential'
          : 'Official Earned Badge',
    badgeLevel:
      cert.badgeLevel === 'Exame Oficial Proctored'
        ? 'Official Proctored Exam'
        : cert.badgeLevel === 'Certificação Oficial Associate'
          ? 'Official Associate Certification'
          : cert.badgeLevel === 'Certificação Oficial Fundamentos'
            ? 'Official Fundamentals Certification'
            : cert.badgeLevel,
  })) as Certification[],
  experience: [
    {
      ...PORTFOLIO_DATA.experience[0],
      company: 'Unimed Medical Cooperative – Campo Belo/MG, Brazil',
      role: 'IT Analyst (2 Consecutive Merit-Based Promotions)',
      period: '02/2025 – 08/25/2026 • 1 yr 7 mos',
      location: 'Campo Belo – MG, Brazil',
      highlight:
        'Rapid growth at the largest medical cooperative in the region: 2 consecutive merit-based promotions and 24/7 mission-critical support for 140+ hospitals, clinics, labs, and physicians.',
      promotions: [
        {
          role: 'IT Analyst',
          period: '04/2026 – 08/25/2026',
          badge: '2nd Merit Promotion (April)',
          badgeType: 'promotion',
          summary: 'Server compute optimization, IT asset and vendor management, licensing, and IT governance.',
          highlights: [
            'Deployed and customized Zabbix 7 LTS monitoring stack for real-time telemetry across servers, switches, and critical services.',
            'Optimized VM resource allocation and compute efficiency across virtualization clusters.',
            'Planned, benchmarked, and led the refresh and standardization of 70% of Unimed corporate workstations.',
            'Audited and optimized corporate Microsoft licensing compliance.',
            'Managed strategic IT vendors, SLA contracts, and advised the DPO on LGPD (data privacy) architecture compliance.',
            '24/7 uninterrupted support for on-premise hospital systems and APIs serving 140+ accredited healthcare providers.',
          ],
        },
        {
          role: 'Network Infrastructure Analyst',
          period: '04/2025 – 03/2026',
          badge: '1st Merit Promotion',
          badgeType: 'promotion',
          summary: 'Proxmox/Hyper-V virtualization, Veeam Backup (10m RPO), enterprise networking, and perimeter security.',
          highlights: [
            'Reduced RPO (Recovery Point Objective) from 24 hours down to 10 minutes on vital medical authorization and management systems.',
            'Implemented enterprise Veeam Backup & Replication across all critical servers with weekly restore tests and runbooks.',
            'Migrated legacy VMware workloads to high-availability Proxmox VE and Hyper-V clusters.',
            'Designed and executed structured cabling, L2/L3 managed switches with VLAN segmentation, and high-density UniFi Wi-Fi for the new Medical Center.',
            'Created and managed MikroTik RouterOS IPsec site-to-site and client-to-site VPN tunnels.',
            'Deployed and managed reverse proxy infrastructure for secure publication of internal systems and APIs.',
            'Deployed and managed corporate EDR/XDR endpoint security across the workstation and server fleet.',
          ],
        },
        {
          role: 'IT Assistant',
          period: '02/2025 – 03/2025',
          badge: 'Entry Role (2 months)',
          badgeType: 'initial',
          summary: 'Technical support, hardware/software asset audit, GLPI deployment, and ITIL governance.',
          highlights: [
            'Deployed and configured GLPI structured around ITIL service catalogs and strict SLAs.',
            'Conducted full hardware and software license inventory, identifying bottlenecks and modernization opportunities.',
            'Delivered fast technical support for internal staff and external healthcare providers.',
          ],
        },
      ],
    },
    {
      ...PORTFOLIO_DATA.experience[1],
      company: 'Stratus Telecom – Campo Belo/MG, Brazil',
      role: 'Internal Telecommunications Analyst',
      period: '03/2023 – 12/2024 • 1 yr 10 mos',
      location: 'Campo Belo – MG, Brazil',
      highlight:
        'First experience in telecommunications, providing internal technical support and remote troubleshooting for fiber optic and radio networks.',
      achievements: [
        'Remote support and troubleshooting for residential and corporate customers over EPON/GPON fiber optic and radio links.',
        'Technical assistance to field crews diagnosing optical attenuation, network loops, signal drops, and router/hotspot setup.',
        'Incident and fiber-cut follow-up, coordinating with field teams to restore service within support timeframes.',
      ],
    },
  ] as Experience[],
  education: [
    {
      id: 'unopar',
      institution: 'Universidade Norte do Paraná (UNOPAR)',
      degree: 'B.Sc. in Information Systems',
      period: '2024 – H1 2027 (Expected)',
      status: 'In Progress (Entering Final Semester • Expected H1 2027)',
      details:
        'Undergraduate degree focused on Software Engineering, Distributed Systems Architecture, Networking, IT Governance, and Databases.',
    },
    {
      id: 'cefet',
      institution: 'Federal Center for Technological Education (CEFET)',
      degree: 'Technical Degree in Informatics',
      period: '2023 – 2024',
      status: 'Completed',
      details:
        'Hands-on technical program covering Computer Networks, Operating Systems, Hardware Architecture, and Infrastructure Maintenance (1,320 hours).',
    },
  ] as Education[],
  skills: [
    { category: 'Cloud & Virtualization', items: PORTFOLIO_DATA.skills[0].items },
    { category: 'Containers & Orchestration', items: PORTFOLIO_DATA.skills[1].items },
    { category: 'IaC & CI/CD Automation', items: PORTFOLIO_DATA.skills[2].items },
    { category: 'Observability & Reliability', items: PORTFOLIO_DATA.skills[3].items },
    {
      category: 'Networking & Security',
      items: PORTFOLIO_DATA.skills[4].items.map((item) => (item === 'Proxy-Reverso' ? 'Reverse Proxy' : item)),
    },
    { category: 'Bare-Metal & Governance', items: PORTFOLIO_DATA.skills[5].items },
  ],
  pipelineSteps: PORTFOLIO_DATA.pipelineSteps.map((step, i) => {
    const enDescriptions = [
      'Standardized development with protected branches, reviewed Pull Requests, and auditable semantic history.',
      'Static code validation, automated test suites (Vitest/Pytest/JUnit), Terraform linting, and vulnerability scanning.',
      'Optimized multi-arch builds for linux/amd64 and linux/arm64 (Ampere A1) using lean non-root Alpine images.',
      'Versioned image publishing by immutable SHA digest and semantic tags for full code-to-artifact traceability.',
      'Declarative provisioning on AWS EKS / OCI OKE with native state locking and keyless OIDC federation.',
      'Private-subnet workload execution with Liveness/Readiness probes, Ingress Controller, and Karpenter/HPA autoscaling.',
      'Continuous metrics scraping (/metrics), saturation dashboards, burn-rate alerts, and 99.99% SLO/SLA tracking.',
    ];
    return {
      ...step,
      description: enDescriptions[i] ?? step.description,
    };
  }) as PipelineStep[],
};

export function getPortfolioData(lang: Language) {
  return lang === 'en' ? PORTFOLIO_DATA_EN : PORTFOLIO_DATA;
}
