import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  keyword: z.string(),
  category: z.string(),
  updatedAt: z.string(),
  author: z.string().default('魔法上网编辑部'),
  readingTime: z.string().default('约 8 分钟'),
  featured: z.boolean().default(false),
  faq: z
    .array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    )
    .optional(),
  relatedLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    )
    .optional(),
});

export const collections = {
  guides: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
    schema: articleSchema,
  }),
  tutorials: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
    schema: articleSchema,
  }),
  tech: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/tech' }),
    schema: articleSchema,
  }),
  troubleshooting: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/troubleshooting' }),
    schema: articleSchema,
  }),
};
