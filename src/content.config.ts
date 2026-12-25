// src/content.config.ts
// This file tells Astro: "these folders are collections of Markdown files,
// and every file must have these fields at the top (the 'frontmatter')."
// If a note is missing a title or has a bad date, the build stops and tells you why.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),                 // groups notes on the Notes page, e.g. "Digital logic"
    order: z.number().default(100),    // reading order inside a topic (1 comes first)
    course: z.string().optional(),     // optional course code
    summary: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false), // draft: true hides a note from the site
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
    featured: z.boolean().default(false), // featured: true shows it on the home page
    link: z.string().url().optional(),    // live site or GitHub repo
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, projects };
