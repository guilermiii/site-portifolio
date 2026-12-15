import type { Language } from '../context/LanguageContext';

export interface ArticleScreenshot {
  src: string;
  title: string;
  caption: string;
}

export interface ProjectArticleMeta {
  slug: string;
  lang: Language;
  title: string;
  subtitle: string;
  category: string;
  readingTime: string;
  date: string;
  repoUrl: string;
  repoLabel: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  diagramUrl?: string;
  diagramAlt?: string;
  tags: string[];
  order: number;
  gallery: ArticleScreenshot[];
}

export interface ProjectArticle extends ProjectArticleMeta {
  content: string;
}

const ARTICLE_GALLERIES: Record<string, Record<Language, ArticleScreenshot[]>> = {
  'monitoring-always-free-oci': {
    pt: [
      {
        src: '/images/articles/oci-monitor-lockscreen.webp',
        title: 'Tela de Acesso & Modo Portfólio (Privacy Mode)',
        caption: 'Separação entre painel administrativo (JWT HttpOnly + bcrypt) e demonstração pública com OCIDs e IPs anonimizados.',
      },
      {
        src: '/images/articles/oci-monitor-burnrate-compute.webp',
        title: 'Projeção Mensal (Burn-Rate) & Compute / Kubernetes 2026',
        caption: 'Previsão linear de Ampere OCPU-Horas (1.500h/mês) e Tráfego de Saída (10 TB), além de Ampere A1 (2 OCPU/12 GB), AMD Micro, OKE Basic e OCIR.',
      },
      {
        src: '/images/articles/oci-monitor-storage-network.webp',
        title: 'Armazenamento & Rede Always Free',
        caption: 'Monitoramento de Block/Boot Volumes (200 GB), Volume Backups (5), Object Storage (20 GB), VCNs, IPs Públicos, Load Balancers, Bastion e VPN IPsec.',
      },
      {
        src: '/images/articles/oci-monitor-databases-security.webp',
        title: 'Bancos de Dados, Segurança & Serviços Extras',
        caption: 'Cobertura de Autonomous DB, Oracle NoSQL, MySQL HeatWave, OCI Vault (HSM/Secrets), OCI Certificates (CAs) e Monitoring Alarms & ONS.',
      },
      {
        src: '/images/articles/oci-monitor-catalog-19.webp',
        title: 'Catálogo Always Free 2026 (19 Recursos)',
        caption: 'Visão unificada com 9 abas, busca em tempo real e filtros por status (Todos, Provisionados e Não Provisionados) com selo $0 Always Free.',
      },
    ],
    en: [
      {
        src: '/images/articles/oci-monitor-lockscreen.webp',
        title: 'Access Screen & Portfolio Privacy Mode',
        caption: 'Clean split between Admin Login (HttpOnly JWT + bcrypt) and public demo mode with anonymized OCIDs and IPs.',
      },
      {
        src: '/images/articles/oci-monitor-burnrate-compute.webp',
        title: 'Monthly Burn-Rate Forecast & Compute / Kubernetes 2026',
        caption: 'Linear projection for Ampere OCPU-hours (1,500h/mo) and Outbound Egress (10 TB), plus Ampere A1 (2 OCPU/12 GB), AMD Micro, OKE Basic, and OCIR.',
      },
      {
        src: '/images/articles/oci-monitor-storage-network.webp',
        title: 'Always Free Storage & Networking',
        caption: 'Tracks Block/Boot Volumes (200 GB), Volume Backups (5), Object Storage (20 GB), VCNs, Public IPs, Load Balancers, Bastion, and IPsec VPN.',
      },
      {
        src: '/images/articles/oci-monitor-databases-security.webp',
        title: 'Databases, Security & Extra Services',
        caption: 'Covers Autonomous DB, Oracle NoSQL, MySQL HeatWave, OCI Vault (HSM/Secrets), OCI Certificates (CAs), and Monitoring Alarms & ONS.',
      },
      {
        src: '/images/articles/oci-monitor-catalog-19.webp',
        title: 'Always Free 2026 Catalog (19 Resources)',
        caption: 'Unified view across 9 tabs with live search, status filters (All, Provisioned, Unprovisioned), and $0 Always Free compliance badges.',
      },
    ],
  },
  'eks-express': {
    pt: [
      {
        src: '/images/articles/estudo-ai-antigravity-mcps.webp',
        title: 'Antigravity CLI com 3 MCP Servers Ativos',
        caption: 'Integração real dos servidores MCP aws-mcp, github e terraform usados no laboratório estudo-ai.',
      },
      {
        src: '/images/articles/estudo-ai-floci-apply.webp',
        title: 'Provisionamento Multi-Stack EKS no Floci Local',
        caption: 'Execução e validação das stacks 01-networking até 05-observability com Karpenter, External DNS e AWS Load Balancer Controller rodando localmente.',
      },
      {
        src: '/images/articles/estudo-ai-floci-troubleshooting.webp',
        title: 'Troubleshooting Real & Uso da Skill Floci',
        caption: 'Diagnóstico de divergências de remote_state e limitações do emulador Floci, resolvidos com ajuste de versões de add-ons via skill dedicada.',
      },
    ],
    en: [
      {
        src: '/images/articles/estudo-ai-antigravity-mcps.webp',
        title: 'Antigravity CLI with 3 Active MCP Servers',
        caption: 'Live integration of aws-mcp, github, and terraform MCP servers powering the estudo-ai platform engineering lab.',
      },
      {
        src: '/images/articles/estudo-ai-floci-apply.webp',
        title: 'Multi-Stack EKS Provisioning on Local Floci',
        caption: 'Applying and validating stacks 01-networking through 05-observability with Karpenter, External DNS, and AWS Load Balancer Controller locally.',
      },
      {
        src: '/images/articles/estudo-ai-floci-troubleshooting.webp',
        title: 'Real-World Troubleshooting with the Floci Skill',
        caption: 'Diagnosing remote_state mismatches and local emulator constraints, resolved by aligning supported EKS add-on versions via a custom skill.',
      },
    ],
  },
  'nsse-iac': {
    pt: [
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-architecture-overview.svg',
        title: 'Arquitetura Implementada Atualmente (3/7 Camadas)',
        caption: 'Recorte exato do que já está codificado nas stacks backend/, network/, server/ e no scaffold de serverless/.',
      },
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-provisioning-pipeline.svg',
        title: 'Ordem de Provisionamento das Stacks Terraform',
        caption: 'Sequência de execução respeitando Data Sources entre camadas (backend -> network -> server -> serverless) e teardown inverso.',
      },
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-ssm-patching-flow.svg',
        title: 'Fluxo Automatizado de Patch Management com AWS SSM',
        caption: 'Patch Baseline Debian com blocos dynamic, janela de carência, max_concurrency = 1 e logs restritos no bucket S3 logs-bucket-nsse.',
      },
    ],
    en: [
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-architecture-overview.svg',
        title: 'Currently Implemented Architecture (3/7 Layers)',
        caption: 'Exact snapshot of what is already coded across backend/, network/, server/, and the serverless/ scaffold.',
      },
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-provisioning-pipeline.svg',
        title: 'Terraform Stack Provisioning Order',
        caption: 'Execution flow respecting cross-layer Data Sources (backend -> network -> server -> serverless) and reverse teardown.',
      },
      {
        src: 'https://raw.githubusercontent.com/guilermiii/nsse-iac/main/docs/images/nsse-ssm-patching-flow.svg',
        title: 'Automated AWS SSM Patch Management Flow',
        caption: 'Custom Debian Patch Baseline with dynamic blocks, quarantine delay, max_concurrency = 1, and least-privilege S3 audit logs.',
      },
    ],
  },
};

function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized };
  }

  const endIndex = normalized.indexOf('\n---\n', 4);
  if (endIndex === -1) {
    return { data: {}, content: normalized };
  }

  const frontmatterBlock = normalized.slice(4, endIndex);
  const content = normalized.slice(endIndex + 5).trim();
  const data: Record<string, string> = {};

  for (const line of frontmatterBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    const rawValue = line.slice(colonIdx + 1).trim();
    data[key] = rawValue.replace(/^["']|["']$/g, '');
  }

  return { data, content };
}

const rawModules = import.meta.glob('../content/projects/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const ALL_ARTICLES: ProjectArticle[] = Object.entries(rawModules)
  .map(([, raw]) => {
    const { data, content } = parseFrontmatter(raw);
    const slug = data.slug ?? '';
    const lang: Language = data.lang === 'en' ? 'en' : 'pt';
    const tags = data.tags
      ? data.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    return {
      slug,
      lang,
      title: data.title ?? '',
      subtitle: data.subtitle ?? '',
      category: data.category ?? '',
      readingTime: data.readingTime ?? '5 min',
      date: data.date ?? '',
      repoUrl: data.repoUrl ?? '',
      repoLabel: data.repoLabel ?? 'GitHub',
      secondaryRepoUrl: data.secondaryRepoUrl || undefined,
      secondaryRepoLabel: data.secondaryRepoLabel || undefined,
      diagramUrl: data.diagramUrl || undefined,
      diagramAlt: data.diagramAlt || undefined,
      tags,
      order: Number(data.order ?? 99),
      gallery: ARTICLE_GALLERIES[slug]?.[lang] ?? [],
      content,
    };
  })
  .filter((article) => Boolean(article.slug))
  .sort((a, b) => a.order - b.order);

export const FEATURED_ARTICLE_SLUGS = new Set(ALL_ARTICLES.map((a) => a.slug));

export function getArticles(lang: Language): ProjectArticle[] {
  return ALL_ARTICLES.filter((a) => a.lang === lang);
}

export function getArticleBySlug(slug: string, lang: Language): ProjectArticle | undefined {
  return (
    ALL_ARTICLES.find((a) => a.slug === slug && a.lang === lang) ??
    ALL_ARTICLES.find((a) => a.slug === slug && a.lang === 'pt')
  );
}
