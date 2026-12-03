import { getPublishedOuyiArticles } from '@/lib/ouyi-scheduled';

export const dynamic = 'force-static';

const baseUrls = [
  'https://ouyi.xxmsanguo.com/',
  'https://ouyi.xxmsanguo.com/anzhuo',
  'https://ouyi.xxmsanguo.com/ios',
  'https://ouyi.xxmsanguo.com/pc',
];

export function GET() {
  const lastModified = new Date().toISOString();
  const articleUrls = getPublishedOuyiArticles().map((item) => ({
    url: `https://ouyi.xxmsanguo.com/${item.slug}/`,
    lastmod: `${item.publishDate}T08:00:00+08:00`,
  }));

  const entries = [
    ...baseUrls.map((url) => ({ url, lastmod: lastModified })),
    ...articleUrls,
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url>
    <loc>${e.url}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  });
}
