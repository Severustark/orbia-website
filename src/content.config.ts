import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Essay', 'Guide', 'Product']),
    author: z.string().default('Orbia Team'),
    readingTime: z.number().int().positive(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
