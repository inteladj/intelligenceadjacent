import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');

const bannedWord = String.fromCharCode(70, 111, 114, 116, 114, 101, 117, 109);
const reporter = String.fromCharCode(0x00d6, 0x7a, 0x67, 0x00fc, 0x6e);
const reporterFamily = String.fromCharCode(0x4b, 0x00fc, 0x6c, 0x74, 0x65, 0x6b, 0x69, 0x6e);
const emDash = String.fromCharCode(0x2014);

const failures = [];

function fail(message) {
  failures.push(message);
}

function phrase(...parts) {
  return parts.join('');
}

const zonePatterns = [
  [phrase('local', '-time'), 'i'],
  [phrase('local', ' time'), 'i'],
  [phrase('your local', ' time'), 'i'],
  [phrase('America/', 'Chi', 'cago'), 'i'],
  [phrase('Central', ' Time'), 'i'],
  ['\\b' + phrase('C', 'ST') + '\\b', ''],
  ['\\b' + phrase('C', 'DT') + '\\b', ''],
  ['\\b' + phrase('C', 'T') + '\\b', ''],
  [phrase('UTC', '-5'), 'i'],
  [phrase('UTC', '-6'), 'i'],
  [phrase('UTC', '\u2212', '5'), ''],
  [phrase('UTC', '\u2212', '6'), ''],
  ['\\b' + phrase('Tex', 'as') + '\\b', 'i'],
  ['\\b' + phrase('Chi', 'cago') + '\\b', 'i'],
  [phrase('toLocale', 'String'), ''],
  [phrase('toLocale', 'DateString'), ''],
  [phrase('toLocale', 'TimeString'), ''],
  [phrase('getTimezone', 'Offset'), ''],
  ['(?<!UTC)' + phrase('get', 'FullYear'), ''],
  ['(?<!UTC)' + phrase('get', 'Hours'), ''],
  ['(?<!UTC)' + phrase('get', 'Minutes'), ''],
  ['timeZone\\s*:\\s*[\'"](?!UTC[\'"])', ''],
].map(([source, flags]) => new RegExp(source, flags));

function zoneLeak(text) {
  for (const pattern of zonePatterns) {
    const match = text.match(pattern);
    if (match) return match[0];
  }
  return '';
}

function walk(dir, skip = new Set()) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full, skip));
    else files.push(full);
  }
  return files;
}

function textFiles(files) {
  return files.filter((file) =>
    /\.(md|astro|css|ts|js|mjs|json|yml|yaml|svg|html|txt|xml)$/i.test(file),
  );
}

function read(file) {
  return fs.readFileSync(file, 'utf8');
}

const sourceFiles = textFiles(
  walk(root, new Set(['node_modules', 'dist', '.git', '.astro'])).filter(
    (file) => !file.endsWith('package-lock.json'),
  ),
);

for (const file of sourceFiles) {
  const text = read(file);
  const relative = path.relative(root, file);
  if (text.toLowerCase().includes(bannedWord.toLowerCase())) {
    fail(`${relative} contains the banned word`);
  }
  if (text.includes(reporter) || text.includes(reporterFamily)) {
    fail(`${relative} contains a real personal name`);
  }
  if (text.includes(emDash)) {
    fail(`${relative} contains an em dash`);
  }
  const zone = zoneLeak(text);
  if (zone) fail(`${relative} has a timezone or place hint (${zone})`);
}

const required = [
  'index.html',
  'episodes/index.html',
  'episodes/optimizely-cve-2026-132224/index.html',
  'about/index.html',
  'support/index.html',
  'corrections/index.html',
  'privacy/index.html',
  'terms/index.html',
  '404.html',
  'rss.xml',
  'podcast/index.html',
  'podcast.xml',
  'podcast-cover.jpg',
  'badges/spotify-podcast-badge.svg',
  'CNAME',
  'mark.svg',
  'wordmark-lockup.svg',
  'favicon.svg',
  'favicon.ico',
  'og-image.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'site.webmanifest',
  'robots.txt',
];

for (const relative of required) {
  if (!fs.existsSync(path.join(dist, relative))) fail(`missing dist/${relative}`);
}

const sitemaps = fs.existsSync(dist)
  ? fs.readdirSync(dist).filter((name) => name.startsWith('sitemap') && name.endsWith('.xml'))
  : [];
if (sitemaps.length === 0) fail('missing sitemap xml in dist/');

const builtText = textFiles(walk(dist));
for (const file of builtText) {
  const text = read(file);
  const relative = path.relative(root, file);
  if (text.toLowerCase().includes(bannedWord.toLowerCase())) fail(`${relative} contains the banned word`);
  if (text.includes(reporter) || text.includes(reporterFamily)) {
    fail(`${relative} contains a real personal name`);
  }
  if (text.includes(emDash)) fail(`${relative} contains an em dash`);
  if (!file.endsWith('.js')) {
    const zone = zoneLeak(text);
    if (zone) fail(`${relative} has a timezone or place hint (${zone})`);
  }
  const scripts = [...text.matchAll(/<script\b[^>]*\ssrc=["']([^"']+)["']/gi)].map((match) => match[1]);
  for (const src of scripts) {
    if (/^https?:/i.test(src)) fail(`${relative} loads a third-party script: ${src}`);
  }
}

function publishedEpisodeOrder() {
  const dir = path.join(root, 'src/content/episodes');
  if (!fs.existsSync(dir)) return [];
  const items = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const front = read(path.join(dir, name)).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      const slug = front.match(/^slug:\s*["']?([a-z0-9-]+)/m)?.[1] ?? '';
      const episode = (front.match(/^episode:\s*["']?([^"'\n]+?)["']?\s*$/m)?.[1] ?? '').trim();
      const date = front.match(/^date:\s*([0-9-]+)/m)?.[1] ?? '';
      const draft = /^draft:\s*true\s*$/m.test(front);
      const digits = episode.match(/(\d+)/);
      return {
        slug,
        episode,
        date,
        draft,
        number: digits ? Number.parseInt(digits[1], 10) : null,
      };
    })
    .filter((item) => item.slug && !item.draft);
  items.sort((a, b) => {
    if (a.number !== null && b.number !== null && a.number !== b.number) return b.number - a.number;
    if ((a.number === null) !== (b.number === null)) return a.number === null ? 1 : -1;
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.slug.localeCompare(b.slug);
  });
  return items;
}

const episodeOrder = publishedEpisodeOrder();

const home = fs.existsSync(path.join(dist, 'index.html')) ? read(path.join(dist, 'index.html')) : '';
if (!home.includes('tired of the hype')) fail('home page is missing the positioning line');
if (!home.includes('Security news, minus the hype.')) fail('home page is missing the tagline');
if (!home.includes('/wordmark-lockup.svg')) fail('home page is missing the wordmark');
const latestEpisode = episodeOrder[0];
if (!latestEpisode) fail('no published episode to check on the home page');
else if (!home.includes(latestEpisode.slug)) {
  fail(`home page is missing the latest episode (${latestEpisode.episode || latestEpisode.slug})`);
}
if (home.includes('First episode coming soon.')) fail('home page still shows the empty state');

const support = fs.existsSync(path.join(dist, 'support/index.html'))
  ? read(path.join(dist, 'support/index.html'))
  : '';
if (!support.includes('https://ko-fi.com/intelligenceadjacent')) fail('support page is missing the configured URL');
if (!support.toLowerCase().includes('not tax-deductible')) fail('support page is missing the tax-deductible line');
if (!support.toLowerCase().includes('voluntary')) fail('support page does not say support is voluntary');

const corrections = fs.existsSync(path.join(dist, 'corrections/index.html'))
  ? read(path.join(dist, 'corrections/index.html'))
  : '';
if (!corrections.includes('Page created')) fail('corrections page is missing the publication entry');
if (corrections.includes('</a>or')) fail('corrections page is missing a space after the email link');

const cname = fs.existsSync(path.join(dist, 'CNAME')) ? read(path.join(dist, 'CNAME')).trim() : '';
if (cname !== 'intelligenceadjacent.com') fail(`CNAME is ${JSON.stringify(cname)}`);

const rss = fs.existsSync(path.join(dist, 'rss.xml')) ? read(path.join(dist, 'rss.xml')) : '';
if (!rss.includes('Intelligence Adjacent')) fail('RSS feed is missing the channel title');
if (!rss.includes('CVE-2026-132224')) fail('RSS feed is missing the episode');

const podcastPage = fs.existsSync(path.join(dist, 'podcast/index.html'))
  ? read(path.join(dist, 'podcast/index.html'))
  : '';
if (!podcastPage.includes('https://open.spotify.com/show/5O1PdNd8gm4K4OYth0WVYm')) {
  fail('podcast page is missing the Spotify show URL');
}
if (!podcastPage.includes('Listen on Spotify')) fail('podcast page is missing the Spotify badge');
if (!podcastPage.includes('/badges/spotify-podcast-badge.svg')) {
  fail('podcast page is missing the Spotify badge image');
}

const episodesIndex = fs.existsSync(path.join(dist, 'episodes/index.html'))
  ? read(path.join(dist, 'episodes/index.html'))
  : '';
if (!episodesIndex.includes('CVE-2026-132224')) fail('episodes page is missing the episode');
if (episodesIndex.includes('First episode coming soon.')) fail('episodes page still shows the empty state');
const listedSlugs = [...episodesIndex.matchAll(/href="\/episodes\/([a-z0-9-]+)\//g)].map((match) => match[1]);
const expectedSlugs = episodeOrder.map((item) => item.slug);
if (listedSlugs.join('\n') !== expectedSlugs.join('\n')) {
  fail(
    `episodes page is not in descending episode number (found ${listedSlugs.join(', ') || 'no cards'})`,
  );
}

const episodeHtml = fs.existsSync(path.join(dist, 'episodes/optimizely-cve-2026-132224/index.html'))
  ? read(path.join(dist, 'episodes/optimizely-cve-2026-132224/index.html'))
  : '';
if (!episodeHtml.includes('https://youtu.be/hk2jcpPv5Cc')) fail('episode page is missing the video URL');
if (!episodeHtml.includes('Watch the video')) fail('episode page is missing the video link');
if (!episodeHtml.includes('class="timeline"')) fail('episode page is missing the timeline');
if (!episodeHtml.includes('Nov 16, 07:51') || !episodeHtml.includes('Nov 16, 22:24')) fail('episode timeline is missing its UTC times');
if (episodeHtml.includes('<th>Time (UTC)</th>')) fail('episode timeline is still a scrolling table');
if (!episodeHtml.includes('data-label="Date"')) fail('episode notes tables are missing wrap labels');

const mockBits = ['SSHole', 'sshole-cve-2026-123158', 'CVE-2026-123158'];
for (const file of builtText) {
  const text = read(file);
  const relative = path.relative(root, file);
  for (const bit of mockBits) {
    if (text.includes(bit)) fail(`${relative} still mentions the mock episode (${bit})`);
  }
}

const about = fs.existsSync(path.join(dist, 'about/index.html')) ? read(path.join(dist, 'about/index.html')) : '';
if (!about.includes('hello@intelligenceadjacent.com')) fail('about page is missing the contact email');
if (!about.includes('href="/privacy/"')) fail('footer is missing the privacy link');
if (!about.includes('href="/terms/"')) fail('footer is missing the terms link');

const privacy = fs.existsSync(path.join(dist, 'privacy/index.html'))
  ? read(path.join(dist, 'privacy/index.html'))
  : '';
if (!privacy.includes('https://developers.google.com/terms/api-services-user-data-policy')) {
  fail('privacy page is missing the Google API Services User Data Policy link');
}
if (!privacy.includes('Limited Use')) fail('privacy page is missing the Limited Use requirements');
if (!privacy.includes('https://www.youtube.com/t/terms')) fail('privacy page is missing the YouTube Terms of Service');
if (!privacy.includes('https://policies.google.com/privacy')) fail('privacy page is missing the Google Privacy Policy');
if (!privacy.includes('https://myaccount.google.com/permissions')) {
  fail('privacy page is missing the Google account permissions link');
}

const terms = fs.existsSync(path.join(dist, 'terms/index.html'))
  ? read(path.join(dist, 'terms/index.html'))
  : '';
if (!terms.includes('/corrections/')) fail('terms page is missing the corrections link');
if (!terms.toLowerCase().includes('not legal advice')) fail('terms page is missing the advice limit');

const episodesDir = path.join(root, 'src/content/episodes');
const REQUIRED_H2 = [
  'TL;DR',
  'Am I affected?',
  'What happened',
  'Technical breakdown',
  'Detection and indicators',
  'Protect yourself roadmap',
  'Broader context and lessons learned',
  'Free tools, trainings, and runbooks',
  'Sources',
  'Corrections log',
  'About this page',
];
const REQUIRED_ROADMAP_H3 = [
  'Individuals and families',
  'Small business',
  'Enterprise',
  'What not to panic about',
];
const REQUIRED_SOURCE_H3 = ['Cited and authoritative', 'Research and inspiration'];
const TIMELINE_HEADERS = ['Time (UTC)', 'Event', 'Who says so'];
const NEAR_TIME = /^(time|when|date)(\s*\(utc\))?$/i;

function stripMd(value) {
  return value.replace(/<[^>]+>/g, '').replace(/\\([|_*-])/g, '$1').trim();
}

function splitTableRow(line) {
  let body = line.trim();
  if (body.startsWith('|')) body = body.slice(1);
  if (body.endsWith('|')) body = body.slice(0, -1);
  return body.split('|').map((cell) => stripMd(cell.replace(/\s+/g, ' ')));
}

function markdownTables(body) {
  const lines = body.split(/\n/);
  const tables = [];
  let i = 0;
  while (i < lines.length) {
    if (!/^\|.+\|/.test(lines[i]) || i + 1 >= lines.length || !/^\|[\s:|-]+\|/.test(lines[i + 1])) {
      i += 1;
      continue;
    }
    const start = i;
    const rows = [splitTableRow(lines[i])];
    i += 2;
    while (i < lines.length && /^\|.+\|/.test(lines[i])) {
      rows.push(splitTableRow(lines[i]));
      i += 1;
    }
    tables.push({ start, headers: rows[0], rows: rows.slice(1), before: lines[start] });
  }
  return tables;
}

function sectionBetween(body, startHeading, endTest) {
  const lines = body.split(/\n/);
  const start = lines.findIndex((line) => line.trim() === startHeading);
  if (start === -1) return '';
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (endTest(lines[i].trim())) {
      end = i;
      break;
    }
  }
  return lines.slice(start + 1, end).join('\n');
}

function checkEpisodeMarkdown(file, text) {
  const relative = path.relative(root, file);
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    fail(`${relative} is missing YAML front matter`);
    return;
  }
  const front = match[1];
  const body = match[2];
  for (const field of ['title', 'date', 'slug', 'summary', 'episode', 'severity', 'status', 'pillar']) {
    const present =
      new RegExp(`^${field}\\s*:`, 'm').test(front) &&
      !new RegExp(`^${field}\\s*:\\s*(""|''|)$`, 'm').test(front);
    if (!present) fail(`${relative} front matter is missing ${field}`);
  }

  if (!/>\s*\*\*How this was made\.\*\*/.test(body) && !/> \*\*How this was made\.\*\*/.test(body)) {
    fail(`${relative} is missing the "How this was made" callout`);
  }

  const h2 = [...body.matchAll(/^## (.+)$/gm)].map((item) => item[1].trim());
  for (const heading of REQUIRED_H2) {
    if (!h2.includes(heading)) fail(`${relative} is missing required section "## ${heading}"`);
  }

  const roadmap = sectionBetween(body, '## Protect yourself roadmap', (line) => line.startsWith('## '));
  const roadmapH3 = [...roadmap.matchAll(/^### (.+)$/gm)].map((item) => item[1].trim());
  for (const heading of REQUIRED_ROADMAP_H3) {
    if (!roadmapH3.includes(heading)) {
      fail(`${relative} is missing required roadmap heading "### ${heading}"`);
    }
  }

  const sources = sectionBetween(body, '## Sources', (line) => line.startsWith('## '));
  const sourceH3 = [...sources.matchAll(/^### (.+)$/gm)].map((item) => item[1].trim());
  for (const heading of REQUIRED_SOURCE_H3) {
    if (!sourceH3.includes(heading)) {
      fail(`${relative} is missing required sources heading "### ${heading}"`);
    }
  }

  const tldr = sectionBetween(body, '## TL;DR', (line) => line.startsWith('## '));
  const tldrTables = markdownTables(tldr);
  const stat = tldrTables.find((table) => table.headers.length === 3 && table.headers[0] !== 'Time (UTC)');
  if (!stat) {
    fail(`${relative} is missing the 3-column stat-strip table under TL;DR`);
  }

  const tables = markdownTables(body);
  const exact = tables.find(
    (table) =>
      table.headers.length === TIMELINE_HEADERS.length &&
      TIMELINE_HEADERS.every((header, index) => table.headers[index] === header),
  );
  if (!exact) {
    const near = tables.find(
      (table) =>
        table.headers.length >= 3 &&
        (NEAR_TIME.test(table.headers[0]) || /event|what happened|what/i.test(table.headers[1])),
    );
    if (near) {
      fail(
        `${relative} timeline headers must be exactly "${TIMELINE_HEADERS.join(' | ')}" (found "${near.headers.join(' | ')}"); only the exact headers render as the timeline component`,
      );
    } else {
      fail(`${relative} is missing a timeline table with headers "${TIMELINE_HEADERS.join(' | ')}"`);
    }
  }

  const slugMatch = front.match(/^slug:\s*["']?([a-z0-9-]+)/m);
  const youtubeEmpty = /^youtube:\s*(""|''|$)/m.test(front) || !/^youtube:\s*/m.test(front);
  return { slug: slugMatch ? slugMatch[1] : '', youtubeEmpty };
}

const episodeFiles = fs.existsSync(episodesDir)
  ? fs
      .readdirSync(episodesDir)
      .filter((name) => name.endsWith('.md'))
      .map((name) => path.join(episodesDir, name))
  : [];
if (episodeFiles.length === 0) fail('no episode markdown files found in src/content/episodes');

for (const file of episodeFiles) {
  const info = checkEpisodeMarkdown(file, read(file));
  if (!info?.slug) continue;
  const built = path.join(dist, 'episodes', info.slug, 'index.html');
  if (!fs.existsSync(built)) continue;
  const html = read(built);
  const relative = path.relative(root, built);
  if (!html.includes('class="timeline"')) {
    fail(`${relative} is missing the timeline component (check the Time (UTC) | Event | Who says so table)`);
  }
  if (!html.includes('How this was made')) fail(`${relative} is missing the "How this was made" callout`);
  if (!info.youtubeEmpty && !html.includes('Watch the video')) {
    fail(`${relative} is missing the video link`);
  }
}

if (failures.length > 0) {
  for (const message of failures) console.error(`check: ${message}`);
  process.exit(1);
}

console.log(`check: ${sourceFiles.length} source files and built site look clean`);
