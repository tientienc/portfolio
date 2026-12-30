import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The four stacks on the home page, one Markdown file each.
const stacks = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/stacks' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    order: z.number(),
    // Shown on the center card once the stack is spread out.
    heading: z.string(),
    overview: z.string(),
    // The top photo, for the about stack.
    photo: image().optional(),
  }),
});

// The cards inside each stack. The folder name says which stack a card is in.
const cards = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/cards' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      image: image().optional(),
      alt: z.string().default(''),
      // A small card with a wider print laid across it, like "AI answers".
      layered: z.boolean().default(false),
    }),
});

export const collections = { stacks, cards };
