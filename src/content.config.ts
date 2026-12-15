import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const BLOG_PATH = "src/content/posts";

const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(config.site.author),
      pubDatetime: z.coerce.date(),
      modDatetime: z.coerce.date().optional().nullable(),
      title: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      hideToc: z.boolean().optional(),
      // An empty value means "not set", so the site timezone applies.
      timezone: z
        .string()
        .optional()
        .transform(tz => tz || undefined),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

const PROJECTS_PATH = "src/content/projects";

const projects = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${PROJECTS_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      problem: z.string().optional(),
      solution: z.string().optional(),
      architecture: z.string().optional(),
      stack: z.array(z.string()).default([]),
      github: z.string().optional(),
      demo: z.string().optional(),
      status: z
        .enum(["production", "development", "research", "archived", "planning"])
        .default("development"),
      results: z.array(z.string()).optional(),
      limitations: z.array(z.string()).optional(),
      tags: z.array(z.string()).default(["others"]),
      featured: z.boolean().optional(),
      pubDatetime: z
        .union([z.coerce.date(), z.string().transform(v => new Date(v))])
        .optional(),
      ogImage: image().or(z.string()).optional(),
      description_en: z.string().optional(),
      description_fa: z.string().optional(),
    }),
});

const LAB_PATH = "src/content/lab";

const lab = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: `./${LAB_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z
        .enum([
          "local-llm",
          "rag",
          "ai-agents",
          "python-automation",
          "architecture",
          "security",
          "benchmark",
        ])
        .default("local-llm"),
      objective: z.string().optional(),
      method: z.string().optional(),
      findings: z.array(z.string()).optional(),
      caveats: z.array(z.string()).optional(),
      stack: z.array(z.string()).default([]),
      status: z
        .enum(["planning", "in-progress", "complete", "archived"])
        .default("in-progress"),
      pubDatetime: z
        .union([z.coerce.date(), z.string().transform(v => new Date(v))])
        .optional(),
      tags: z.array(z.string()).default(["lab"]),
      ogImage: image().or(z.string()).optional(),
      title_fa: z.string().optional(),
      description_fa: z.string().optional(),
    }),
});

export const collections = { posts, pages, projects, lab };
