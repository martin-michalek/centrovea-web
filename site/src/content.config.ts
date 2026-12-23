import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const md = (dir: string) =>
  glob({ pattern: "**/*.md", base: `./src/content/${dir}` });
const line = z.enum(["management", "engineering"]);

export const collections = {
  // Prose pages with one shared layout, see src/lib/markdown-sections.ts and src/pages/[page].astro.
  pages: defineCollection({
    loader: md("pages"),
    schema: z.object({
      title: z.string(),
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      mark: z.string().optional(),
      cta: z.boolean().optional(), // closing "Start a Dialogue" band
    }),
  }),
  mandates: defineCollection({
    loader: md("mandates"),
    schema: z.object({
      title: z.string(),
      subline: z.string(),
      description: z.string().optional(),
      order: z.number(),
      related: z.array(z.string()),
    }),
  }),
  products: defineCollection({
    loader: md("products"),
    schema: z.object({
      title: z.string(),
      metaTitle: z.string(),
      description: z.string(),
      subline: z.string(),
      order: z.number(),
      reference: z.string(),
    }),
  }),
  // Credentials cases; the body is the case text, `result` and `title` (else the label) the teaser on other pages.
  cases: defineCollection({
    loader: md("cases"),
    schema: z.object({
      line,
      order: z.number(),
      // full: case on Credentials; brief: one line there; teaser: only on the practice pages
      format: z.enum(["full", "brief", "teaser"]),
      label: z.string(),
      mark: z.string(), // sector pictogram, see CaseMark.astro
      role: z.string().optional(),
      result: z.string().optional(),
      title: z.string().optional(),
      available: z
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
      sectors: z.array(z.string()).default([]),
    }),
  }),
  people: defineCollection({
    loader: md("people"),
    schema: z.object({
      name: z.string(),
      // opening of the profile: the whole text on cards, continued by the body in the full profile
      summary: z.string(),
      order: z.number(),
      board: line, // section of the Competence & Expertise Board
    }),
  }),
  sectors: defineCollection({
    loader: md("sectors"),
    schema: z.object({
      title: z.string(),
      visible: z.boolean(),
      offers: z.array(z.object({ label: z.string(), href: z.string() })),
    }),
  }),
};
