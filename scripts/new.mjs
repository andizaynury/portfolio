// Usage: npm run new -- <project|cert|quote|post> <slug>
import fs from 'node:fs';
import path from 'node:path';
const [kind, slug] = process.argv.slice(2);
const map = { project: ['project.yaml', 'projects'], cert: ['cert.yaml', 'achievements'], quote: ['quote.yaml', 'testimonials'] };
if (!slug || !(kind in map || kind === 'post') || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) { console.log('Usage: npm run new -- <project|cert|quote|post> <slug>\nThe slug uses lowercase letters, numbers and hyphens only.'); process.exit(1); }
const copy = (from, to, f = s => s) => {
  if (fs.existsSync(to)) { console.log('Already exists:', to); process.exit(1); }
  fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f(fs.readFileSync(from, 'utf8'))); console.log('Created', to);
};
if (kind === 'post') {
  const today = new Date().toISOString().slice(0, 10);
  for (const l of ['en', 'id']) copy('scripts/templates/post.md', `src/content/blog/${l}/${slug}.md`, s => s.replace(/__LANG__/g, l).replace(/__PAIR__/g, slug).replace(/__DATE__/g, today));
} else copy(`scripts/templates/${map[kind][0]}`, `src/content/${map[kind][1]}/${slug}.yaml`, s => s.replace(/__SLUG__/g, slug));
