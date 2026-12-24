import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Reviews collection - supports tags for search
const reviews = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
    brand: z.string().optional(),
    fabric: z.string().optional(),
    draft: z.boolean().default(false),
    techSpecs: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    techSpecsSourceUrl: z.string().optional(),
  }),
});

// Reflections collection - personal essays/thoughts
const reflections = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reflections' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Movement collection - fitness, exercise, physical practice
const movement = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/movement' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Learning collection - education, skills, knowledge
const learning = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/learning' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Fabrics collection - fabric type essays and analysis
const fabrics = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/fabrics' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    fabricFamily: z.string(),
    subtypes: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    techSpecs: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
  }),
});

// Journal collection - engineering journal entries synced from ~/.claude/journal.
// Only reviewed, secret-scanned entries are published here (read-only).
const journal = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    project: z.string(),
    date: z.coerce.date(),
    type: z.enum(['change', 'learning', 'plan', 'note']).default('note'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  reviews,
  reflections,
  movement,
  learning,
  fabrics,
  journal,
};
