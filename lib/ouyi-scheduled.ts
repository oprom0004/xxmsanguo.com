import scheduledRaw from '@/data/ouyi-scheduled-articles.json';

export interface ScheduledArticleSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ScheduledArticle {
  slug: string;
  publishDate: string;
  primaryKeyword: string;
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  sections: ScheduledArticleSection[];
  steps: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export function getShanghaiToday(): string {
  if (process.env.PUBLISH_DATE) return process.env.PUBLISH_DATE;
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export function getPublishedOuyiArticles(): ScheduledArticle[] {
  const today = getShanghaiToday();
  const list = (scheduledRaw as ScheduledArticle[]) || [];
  return list
    .filter((item) => item && item.slug && item.publishDate && item.publishDate <= today)
    .sort((a, b) => b.publishDate.localeCompare(a.publishDate));
}

export function getOuyiArticleBySlug(slug: string): ScheduledArticle | undefined {
  return getPublishedOuyiArticles().find((a) => a.slug === slug);
}
