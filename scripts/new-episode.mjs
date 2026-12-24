#!/usr/bin/env node
/**
 * Scaffold a new notes page from episode-template.md.
 * Usage: npm run new:episode -- --slug my-slug --episode IA-000 --title "Episode title"
 * Add --closed-loop to start from episode-template-closed-loop.md (the IA-003 outline plus the
 * closing-the-loop sections) instead of episode-template.md.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const closedLoop = process.argv.includes('--closed-loop');
const templatePath = path.join(root, closedLoop ? 'episode-template-closed-loop.md' : 'episode-template.md');
const episodesDir = path.join(root, 'src/content/episodes');

function arg(name, fallback = '') {
  const flag = `--${name}`;
  const index = process.argv.indexOf(flag);
  if (index === -1) return fallback;
  const value = process.argv[index + 1];
  if (!value || value.startsWith('--')) return fallback;
  return value;
}

const slug = arg('slug');
const episode = arg('episode', 'IA-000');
const title = arg('title', 'Episode title');
const today = new Date().toISOString().slice(0, 10);

if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    'Usage: npm run new:episode -- --slug my-slug [--episode IA-000] [--title "Episode title"] [--closed-loop]',
  );
  console.error('The slug must be lowercase letters, numbers, and hyphens.');
  process.exit(1);
}

if (!fs.existsSync(templatePath)) {
  console.error(`Missing template at ${path.relative(root, templatePath)}`);
  process.exit(1);
}

const dest = path.join(episodesDir, `${slug}.md`);
if (fs.existsSync(dest)) {
  console.error(`Refusing to overwrite ${path.relative(root, dest)}`);
  process.exit(1);
}

let text = fs.readFileSync(templatePath, 'utf8');
text = text.replace(/^title: "Episode title"$/m, `title: ${JSON.stringify(title)}`);
text = text.replace(/^date: 2026-12-08$/m, `date: ${today}`);
text = text.replace(/^updated: 2026-12-08$/m, `updated: ${today}`);
text = text.replace(/^slug: episode-slug$/m, `slug: ${slug}`);
text = text.replace(/^episode: "IA-000"$/m, `episode: ${JSON.stringify(episode)}`);
text = text.replace(/  - date: 2026-12-08$/m, `  - date: ${today}`);
text = text.replace(/\| Dec 8, 2026 \| Page created \|/m, (match) => {
  const [year, month, day] = today.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const label = `${months[Number(month) - 1]} ${Number(day)}, ${year}`;
  return `| ${label} | Page created |`;
});
text = text.replace(
  /This companion page is the source of truth for Intelligence Adjacent episode IA-000\./,
  `This companion page is the source of truth for Intelligence Adjacent episode ${episode}.`,
);

fs.mkdirSync(episodesDir, { recursive: true });
fs.writeFileSync(dest, text);
console.log(`Wrote ${path.relative(root, dest)}`);
console.log('Fill the outline, then set draft to false when the episode should go live.');
