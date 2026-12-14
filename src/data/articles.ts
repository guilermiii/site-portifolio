import type { Language } from '../context/LanguageContext';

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
}

export interface ProjectArticle extends ProjectArticleMeta {
  content: string;
}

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
    const lang: Language = data.lang === 'en' ? 'en' : 'pt';
    const tags = data.tags
      ? data.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [];

    return {
      slug: data.slug ?? '',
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
