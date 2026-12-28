import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      category: z.string().optional(),
      author: z.string().optional(),
      date: z.coerce.date(),
      cover: image().optional(),
    }),
});

export const collections = { blog };
