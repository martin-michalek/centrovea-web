import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const md = (dir: string) =>
  glob({ pattern: "**/*.md", base: `./src/content/${dir}` });
const line = z.enum(["management", "engineering"]);
const draft = z.boolean().default(false);

export const collections = {
  // Prose pages with one shared layout, see src/lib/markdown-sections.ts and src/pages/[page].astro.
  pages: defineCollection({
    loader: md("pages"),
    schema: z.object({
      title: z.string(),
      metaTitle: z.string().optional(),
      description: z.string().optional(),
      drawing: z.string().optional(),
      cta: z.string().optional(), // Dialogue interest of the closing CTA band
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
      draft,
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
      draft,
    }),
  }),
  cases: defineCollection({
    loader: md("cases"),
    schema: z.object({
      line,
      order: z.number(),
      group: z.enum(["engagement", "competence"]).optional(),
      result: z.string(),
      draftResult: draft,
      title: z.string(),
      tags: z.array(z.string()),
      meta: z.string(),
      sectors: z.array(z.string()),
      // hidden while empty
      statement: z
        .object({ quote: z.string(), by: z.string(), consent: z.string() })
        .optional(),
    }),
  }),
  people: defineCollection({
    loader: md("people"),
    schema: z.object({
      name: z.string(),
      initials: z.string(),
      // opening of the profile: the whole text on cards, continued by the body in the full profile
      summary: z.string(),
      order: z.number(),
      lead: line.optional(),
      role: z.string().optional(),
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
