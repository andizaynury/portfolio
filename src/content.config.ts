import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
// Files that start with "_" are templates and are ignored.
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), description: z.string(), date: z.coerce.date(), tags: z.array(z.string()).default([]), lang: z.enum(['en', 'id']), pair: z.string(), sample: z.boolean().default(false) })
});
const step = z.object({ title: z.string(), body: z.string() });
const ptext = z.object({ title: z.string(), summary: z.string(), status: z.string().nullish(), role: z.string().nullish(), duration: z.string().nullish(), team: z.string().nullish(),
  captions: z.array(z.string()).nullish(), overview: z.string().nullish(), problem: z.string().nullish(), approach: z.array(step).nullish(),
  results: z.array(z.object({ label: z.string(), value: z.coerce.string() })).nullish(), challenges: z.array(z.string()).nullish(), learnings: z.array(z.string()).nullish() });
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/projects' }),
  schema: z.object({ slug: z.string().nullish(), order: z.number().default(100), cat: z.enum(['web', 'mobile', 'data', 'ml']), featured: z.boolean().default(false), viz: z.boolean().default(false), sample: z.boolean().default(false),
    stack: z.array(z.string()), links: z.object({ repo: z.string().nullish(), demo: z.string().nullish(), paper: z.string().nullish() }).nullish(), images: z.array(z.string()).nullish(), en: ptext, id: ptext })
});
const adesc = z.object({ desc: z.string(), status: z.string().nullish() });
const achievements = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/achievements' }),
  schema: z.object({ slug: z.string().nullish(), order: z.number().default(100), type: z.enum(['cert', 'award', 'pub']), title: z.string(), issuer: z.string(), date: z.coerce.string(), credId: z.string().nullish(), url: z.string().nullish(),
    image: z.string().nullish(), tags: z.array(z.string()).default([]), sample: z.boolean().default(false), en: adesc, id: adesc })
});
const qtext = z.object({ role: z.string(), quote: z.string() });
const testimonials = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/testimonials' }),
  schema: z.object({ slug: z.string().nullish(), order: z.number().default(100), name: z.string(), sample: z.boolean().default(false), en: qtext, id: qtext })
});
export const collections = { blog, projects, achievements, testimonials };
