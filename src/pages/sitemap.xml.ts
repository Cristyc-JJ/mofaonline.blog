import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '@data/airports';

const SITE = 'https://mofaonline.blog';

export const GET: APIRoute = async () => {
  const [guides, tutorials, tech, troubleshooting] = await Promise.all([
    getCollection('guides'),
    getCollection('tutorials'),
    getCollection('tech'),
    getCollection('troubleshooting'),
  ]);

  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'daily', lastmod: '2026-12-15' },
    { path: '/airports/', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/rankings/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/guides/', priority: '0.9', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/tutorials/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/tech/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/troubleshooting/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-15' },
    { path: '/faq/', priority: '0.8', changefreq: 'weekly', lastmod: '2026-12-15' },
  ];

  const airportPages = AIRPORTS.map((a) => ({
    path: `/airports/${a.slug}/`,
    priority: a.isFeatured ? '0.9' : '0.8',
    changefreq: 'weekly',
    lastmod: a.lastVerified,
  }));

  const articlePages = [
    ...guides.map((p) => ({ path: `/guides/${p.id}/`, priority: '0.8', changefreq: 'weekly', lastmod: p.data.updatedAt })),
    ...tutorials.map((p) => ({ path: `/tutorials/${p.id}/`, priority: '0.8', changefreq: 'weekly', lastmod: p.data.updatedAt })),
    ...tech.map((p) => ({ path: `/tech/${p.id}/`, priority: '0.8', changefreq: 'weekly', lastmod: p.data.updatedAt })),
    ...troubleshooting.map((p) => ({ path: `/troubleshooting/${p.id}/`, priority: '0.8', changefreq: 'weekly', lastmod: p.data.updatedAt })),
  ];

  const allUrls = [...staticPages, ...airportPages, ...articlePages];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
