import { defineCollection, z } from 'astro:content';

const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    slugRef: z.string(),
    title: z.string(),
    domain: z.enum(['micro', 'macro', 'regulacao']),
    updatedAt: z.string(),
  }),
});

export const collections = { lessons };
