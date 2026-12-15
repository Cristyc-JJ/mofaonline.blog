import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const [guides, tutorials, tech, troubleshooting] = await Promise.all([
    getCollection('guides'),
    getCollection('tutorials'),
    getCollection('tech'),
    getCollection('troubleshooting'),
  ]);

  const items = [
    ...guides.map((p) => ({ ...p, path: `/guides/${p.id}/` })),
    ...tutorials.map((p) => ({ ...p, path: `/tutorials/${p.id}/` })),
    ...tech.map((p) => ({ ...p, path: `/tech/${p.id}/` })),
    ...troubleshooting.map((p) => ({ ...p, path: `/troubleshooting/${p.id}/` })),
  ];

  return rss({
    title: '魔法上网｜mofaonline.blog',
    description: '魔法上网指南、12 家机场品牌档案、客户端教程、网络技术与故障排查知识库',
    site: context.site ?? 'https://mofaonline.blog',
    items: items.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.updatedAt),
      link: post.path,
    })),
  });
}
