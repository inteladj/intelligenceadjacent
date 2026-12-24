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

// Exception: one state name in the IA-040 story is allowed only for the IA-040 notes page
// (slug state-unemployment-systems-attacks-dec-2026), as a news fact approved by the owner on Dec 10, 2026.
// It also covers the copies of that page's own title, summary and tags that the site generates on
// listing pages (home, episodes index with its tag filter, RSS, corrections). Only that one pattern
// is skipped, and only inside those files or inside markup blocks that link to that slug.
// Every other timezone or place pattern still applies everywhere, including on that page.
// The IA-040 entry in src/data/podcast.json gets the same one-word exemption (see maskTexasInPodcastEntry).
const texasNewsFactSlug = 'state-unemployment-systems-attacks-dec-2026';
const texasPattern = new RegExp('\\b' + phrase('Tex', 'as') + '\\b', 'i');

function isTexasNewsFactPage(relative) {
  const normalized = relative.split(path.sep).join('/');
  return (
    normalized === `src/content/episodes/${texasNewsFactSlug}.md` ||
    normalized === `dist/episodes/${texasNewsFactSlug}/index.html`
  );
}

function maskTexasInSlugBlocks(text) {
  const block = new RegExp(
    `<(article|div|item|tr)\\b[^>]*>(?:(?!<\\1\\b)[\\s\\S])*?/episodes/${texasNewsFactSlug}/[\\s\\S]*?</\\1>`,
    'g',
  );
  const maskWord = (chunk) => chunk.replace(new RegExp(texasPattern.source, 'gi'), '');
  // Tag filter buttons on the episodes index, only if every card carrying that tag is this episode's card.
  // Decided on the original text, before the word is masked inside the card.
  const cards = [...text.matchAll(/<div data-tags="([^"]*)">([\s\S]*?)<\/article>/g)];
  const tagged = cards.filter((card) =>
    card[1].split(/\s+/).some((tag) => new RegExp('^' + texasPattern.source + '$', 'i').test(tag)),
  );
  let masked = text.replace(block, maskWord);
  const onlyThisEpisode =
    tagged.length > 0 && tagged.every((card) => card[2].includes(`/episodes/${texasNewsFactSlug}/`));
  if (onlyThisEpisode) {
    masked = masked.replace(
      new RegExp(
        '<button type="button" class="filter-button" data-filter="' +
          phrase('tex', 'as') +
          '" id="' +
          phrase('tex', 'as') +
          '" aria-pressed="false">\\s*' +
          phrase('tex', 'as') +
          '\\s*<\\/button>',
        'g',
      ),
      '',
    );
  }
  return masked;
}

// The same news fact is allowed in that one episode's entry in the podcast data file (its feed description).
// Only the entry whose slug is the news-fact slug is masked, and only for that one word; every other
// entry in the file and every other pattern is still checked.
function maskTexasInPodcastEntry(text, relative) {
  if (relative.split(path.sep).join('/') !== 'src/data/podcast.json') return text;
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return text;
  }
  for (const episode of data.episodes ?? []) {
    if (episode.slug === texasNewsFactSlug && typeof episode.description === 'string') {
      episode.description = episode.description.replace(new RegExp(texasPattern.source, 'gi'), '');
    }
  }
  return JSON.stringify(data);
}

function zoneLeakForFile(text, relative) {
  text = maskTexasInPodcastEntry(text, relative);
  if (isTexasNewsFactPage(relative)) {
    for (const pattern of zonePatterns) {
      if (pattern.source === texasPattern.source) continue;
      const match = text.match(pattern);
      if (match) return match[0];
    }
    return '';
  }
  return zoneLeak(maskTexasInSlugBlocks(text));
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
  const zone = zoneLeakForFile(text, relative);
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
  'topics/index.html',
  'tools/index.html',
  'news-archive/index.html',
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
    const zone = zoneLeakForFile(text, relative);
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

// Episodes that set format: closed-loop are the new direction; every other episode is news-era.
function closedLoopSlugs() {
  const dir = path.join(root, 'src/content/episodes');
  const set = new Set();
  if (!fs.existsSync(dir)) return set;
  for (const name of fs.readdirSync(dir).filter((item) => item.endsWith('.md'))) {
    const front = read(path.join(dir, name)).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const slug = front.match(/^slug:\s*["']?([a-z0-9-]+)/m)?.[1] ?? '';
    if (/^draft:\s*true\s*$/m.test(front)) continue;
    if (slug && /^format:\s*["']?closed-loop["']?\s*$/m.test(front)) set.add(slug);
  }
  return set;
}
const closedLoop = closedLoopSlugs();
const latestClosedLoop = episodeOrder.find((item) => closedLoop.has(item.slug));

const home = fs.existsSync(path.join(dist, 'index.html')) ? read(path.join(dist, 'index.html')) : '';
if (!home.includes('find the root cause, and learn to fix and detect them')) {
  fail('home page is missing the closing-the-loop promise');
}
if (!home.includes('Offensive security, closed loop.')) fail('home page is missing the tagline');
for (const href of ['/topics/', '/tools/', '/news-archive/']) {
  if (!home.includes('href="' + href + '"')) fail('home page is missing the link to ' + href);
}
if (!home.includes('/wordmark-lockup.svg')) fail('home page is missing the wordmark');
const latestEpisode = episodeOrder[0];
if (!latestEpisode) fail('no published episode to check on the home page');
else if (latestClosedLoop && !home.includes(latestClosedLoop.slug)) {
  fail(`home page is missing the latest closing-the-loop episode (${latestClosedLoop.episode || latestClosedLoop.slug})`);
} else if (!latestClosedLoop && !home.includes('href="/news-archive/"')) {
  fail('home page is missing the News archive link while there are no closing-the-loop episodes');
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

// Main navigation: Topics, Tools and News archive are linked; the podcast is de-emphasized and
// stays reachable from the footer only. The podcast page and feed must still build (checked above).
const headerOf = (html) => html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
const footerOf = (html) => html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
const homeHeader = headerOf(home);
for (const href of ['/episodes/', '/topics/', '/tools/', '/news-archive/', '/about/']) {
  if (!homeHeader.includes('href="' + href + '"')) fail('main navigation is missing the link to ' + href);
}
if (homeHeader.includes('href="/podcast/"')) fail('main navigation still links the podcast');
if (!footerOf(home).includes('href="/podcast/"')) fail('footer is missing the podcast link');

// News archive: lists every published news-era episode, links each at its unchanged /episodes/ URL,
// and lists no closing-the-loop episode.
const archive = fs.existsSync(path.join(dist, 'news-archive/index.html'))
  ? read(path.join(dist, 'news-archive/index.html'))
  : '';
const archiveSlugs = new Set([...archive.matchAll(/href="\/episodes\/([a-z0-9-]+)\//g)].map((match) => match[1]));
for (const item of episodeOrder) {
  if (closedLoop.has(item.slug)) {
    if (archiveSlugs.has(item.slug)) fail(`news archive lists the closing-the-loop episode ${item.slug}`);
  } else if (!archiveSlugs.has(item.slug)) {
    fail(`news archive is missing the news-era episode ${item.slug}`);
  }
}

// Every topic and series hub must build.
for (const relative of ['topics/web-apps/', 'topics/active-directory/', 'topics/cloud/', 'topics/ai-security/', 'series/kali-tools-closed-loop/']) {
  if (!fs.existsSync(path.join(dist, relative, 'index.html'))) fail(`missing dist/${relative}index.html`);
}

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
const ALLOWED_IMPACT_H2 = ['What was taken, and what it means', 'Scope and impact'];
const TIMELINE_EVENT_MAX = 120;
const TIME_CELL_DATE = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}$/;
const TIME_CELL_CLOCK = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{1,2}, \d{4}, \d{2}:\d{2}$/;
const CODE_FENCE_LANGS = new Set([
  'bash',
  'sh',
  'shell',
  'zsh',
  'console',
  'javascript',
  'js',
  'typescript',
  'ts',
  'json',
  'python',
  'py',
  'yaml',
  'yml',
  'html',
  'css',
  'sql',
  'go',
  'rust',
  'c',
  'cpp',
  'java',
  'ruby',
  'php',
  'toml',
  'xml',
  'ini',
  'dockerfile',
  'diff',
  'http',
]);
// Notes pages published before the tightened timeline and Detection rules.
// Do not backfill these; new slugs get the extra checks below.
const LEGACY_NOTES_SLUGS = new Set([
  '1password-backend-incident-nov-2026',
  'ai-assisted-intrusions',
  'ai-cracked-encryption-rumor',
  'college-board-account-incident-dec-2026',
  'drupal-installer-sa-core-2026-019',
  'federal-breach-wave',
  'optimizely-cve-2026-132224',
  'react2keys',
  'wp-rocket-cve-2026-125812',
]);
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

function stripFencesAndComments(body) {
  return body.replace(/```[\s\S]*?```/g, '').replace(/<!--[\s\S]*?-->/g, '');
}

function headingOrderIssues(body, relative, allowClosedLoop = false) {
  const h2 = [...body.matchAll(/^## (.+)$/gm)].map((item) => item[1].trim());
  const requiredSeen = h2.filter((heading) => REQUIRED_H2.includes(heading));
  if (requiredSeen.join('\n') !== REQUIRED_H2.join('\n')) {
    fail(`${relative} required headings are out of order (expected ${REQUIRED_H2.join(' / ')})`);
  }
  const extras = h2.filter((heading) => !REQUIRED_H2.includes(heading));
  const happened = h2.indexOf('What happened');
  const technical = h2.indexOf('Technical breakdown');
  for (const heading of extras) {
    const index = h2.indexOf(heading);
    if (allowClosedLoop && CLOSED_LOOP_H2.includes(heading)) continue;
    if (!ALLOWED_IMPACT_H2.includes(heading)) {
      fail(`${relative} has an unexpected heading "## ${heading}"`);
      continue;
    }
    if (happened === -1 || technical === -1 || index <= happened || index >= technical) {
      fail(`${relative} heading "## ${heading}" must sit between What happened and Technical breakdown`);
    }
  }
}

function timelineCellIssues(body, relative) {
  const tables = markdownTables(body);
  const timeline = tables.find(
    (table) =>
      table.headers.length === TIMELINE_HEADERS.length &&
      TIMELINE_HEADERS.every((header, index) => table.headers[index] === header),
  );
  if (!timeline) return;
  timeline.rows.forEach((row, index) => {
    const time = (row[0] ?? '').trim();
    const event = (row[1] ?? '').trim();
    const where = `${relative} timeline row ${index + 1}`;
    if (/\bUTC\b/i.test(time)) {
      fail(`${where} time cell must not include "UTC" (found "${time}")`);
    }
    const dateOnly = TIME_CELL_DATE.test(time);
    const clock = TIME_CELL_CLOCK.test(time);
    if (time !== 'Not published' && !dateOnly && !clock) {
      fail(
        `${where} time cell must be "Mon D, YYYY", "Mon D, YYYY, HH:MM", or "Not published" (found "${time}")`,
      );
    }
    if (dateOnly && !event.startsWith('Time of day not published.')) {
      fail(`${where} date-only event must start with "Time of day not published."`);
    }
    if (event.length > TIMELINE_EVENT_MAX) {
      fail(`${where} event is ${event.length} characters; cap is ${TIMELINE_EVENT_MAX}`);
    }
  });
}

function isCodeSample(lang, content) {
  if (CODE_FENCE_LANGS.has((lang || '').toLowerCase())) return true;
  const lines = content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return false;
  if (/lure themes to flag/i.test(content) || /official (reset )?path/i.test(content)) return false;
  if (/->|→/.test(content)) return false;
  const indicator =
    /(?:\[\.]|https?:\/\/|\b\d{1,3}(?:\.\d{1,3}){3}\b|sha-?256|curl |grep |drush |npm |^[A-Fa-f0-9]{32,}$)/i;
  const hits = lines.filter((line) => indicator.test(line)).length;
  return hits >= Math.ceil(lines.length / 2);
}

function detectionFenceIssues(body, relative) {
  const detection = sectionBetween(body, '## Detection and indicators', (line) => line.startsWith('## '));
  const fence = /```(\w*)\r?\n([\s\S]*?)```/g;
  let match;
  while ((match = fence.exec(detection))) {
    const lang = match[1] || '';
    const content = match[2] || '';
    if (!isCodeSample(lang, content)) {
      fail(
        `${relative} Detection and indicators has a non-code fenced block; use a list and blockquote callouts instead`,
      );
    }
  }
}

function proseArrowIssues(body, relative) {
  const prose = stripFencesAndComments(body);
  if (/->|→/.test(prose)) {
    fail(`${relative} has an ASCII arrow in prose; write the steps in words`);
  }
}

function detectionHtmlIssues(html, relative) {
  const match = html.match(/<h2[^>]*>Detection and indicators<\/h2>([\s\S]*?)(?=<h2|\Z)/i);
  if (!match) return;
  const section = match[1];
  const pres = [...section.matchAll(/<pre\b([^>]*)>([\s\S]*?)<\/pre>/gi)];
  for (const item of pres) {
    const attrs = item[1] || '';
    const lang = (attrs.match(/data-language="([^"]*)"/i) || ['', ''])[1];
    const content = item[2].replace(/<[^>]+>/g, '');
    if (!isCodeSample(lang, content)) {
      fail(`${relative} Detection and indicators rendered a non-code <pre> block`);
    }
  }
}

// Closing-the-loop notes pages (front matter format: closed-loop) keep every IA-003 section and add
// these sections, each in a fixed slot. Pages without that field are never asked for them, so past
// pages and any news-era page render and pass exactly as before.
const CLOSED_LOOP_H2 = [
  'Lab setup outline',
  'Root cause',
  'The fix',
  'Detection content',
  'Tools used',
  'AI workflow and prompts',
];
// Each new section must sit after one of after and before the before heading in the page's h2 order.
const CLOSED_LOOP_SLOTS = {
  'Lab setup outline': { after: ['What happened', ...ALLOWED_IMPACT_H2], before: 'Technical breakdown' },
  'Root cause': { after: ['Technical breakdown'], before: 'Detection and indicators' },
  'The fix': { after: ['Root cause'], before: 'Detection and indicators' },
  'Detection content': { after: ['Detection and indicators'], before: 'Protect yourself roadmap' },
  'Tools used': { after: ['Free tools, trainings, and runbooks'], before: 'Sources' },
  'AI workflow and prompts': { after: ['Tools used'], before: 'Sources' },
};
const CLOSED_LOOP_H3 = {
  'Tools used': ['Demo the risk', 'Detect it'],
  'AI workflow and prompts': ['Where AI helped', 'Where AI was wrong or needed checking', 'Prompts'],
};
const TOOL_TABLE_HEADERS = ['Tool', 'Used for', 'Official link', 'Kali tool page'];

function h2List(body) {
  return [...body.matchAll(/^## (.+)$/gm)].map((item) => item[1].trim());
}

function closedLoopHeadingIssues(body, relative) {
  const h2 = h2List(body);
  const extras = h2.filter((heading) => !REQUIRED_H2.includes(heading) && !ALLOWED_IMPACT_H2.includes(heading));
  for (const heading of extras) {
    if (!CLOSED_LOOP_H2.includes(heading)) fail(`${relative} has an unexpected heading "## ${heading}"`);
  }
  for (const heading of CLOSED_LOOP_H2) {
    const count = h2.filter((item) => item === heading).length;
    if (count === 0) {
      fail(`${relative} is a closing-the-loop page and is missing "## ${heading}"`);
      continue;
    }
    if (count > 1) fail(`${relative} has "## ${heading}" more than once`);
    const index = h2.indexOf(heading);
    const slot = CLOSED_LOOP_SLOTS[heading];
    const afterIndexes = slot.after.map((item) => h2.lastIndexOf(item)).filter((item) => item !== -1);
    const before = h2.indexOf(slot.before);
    if (afterIndexes.length === 0 || before === -1 || index <= Math.max(...afterIndexes) || index >= before) {
      fail(`${relative} heading "## ${heading}" must sit between "${slot.after[0]}" and "${slot.before}"`);
    }
  }
  const rootCause = h2.indexOf('Root cause');
  const fix = h2.indexOf('The fix');
  if (rootCause !== -1 && fix !== -1 && fix < rootCause) {
    fail(`${relative} heading "## The fix" must come after "## Root cause"`);
  }
  const toolsUsed = h2.indexOf('Tools used');
  const ai = h2.indexOf('AI workflow and prompts');
  if (toolsUsed !== -1 && ai !== -1 && ai < toolsUsed) {
    fail(`${relative} heading "## AI workflow and prompts" must come after "## Tools used"`);
  }
  for (const [heading, required] of Object.entries(CLOSED_LOOP_H3)) {
    if (!h2.includes(heading)) continue;
    const section = sectionBetween(body, `## ${heading}`, (line) => line.startsWith('## '));
    const h3 = [...section.matchAll(/^### (.+)$/gm)].map((item) => item[1].trim());
    for (const sub of required) {
      if (!h3.includes(sub)) fail(`${relative} is missing "### ${sub}" under "## ${heading}"`);
    }
  }
  for (const heading of CLOSED_LOOP_H2) {
    if (!h2.includes(heading)) continue;
    const section = sectionBetween(body, `## ${heading}`, (line) => line.startsWith('## '));
    if (section.replace(/^### .+$/gm, '').trim().length < 20) fail(`${relative} section "## ${heading}" is empty`);
  }
}

let toolSlugCache = null;
function knownToolSlugs() {
  if (toolSlugCache) return toolSlugCache;
  toolSlugCache = new Set();
  const file = path.join(root, 'src/data/tools.json');
  if (fs.existsSync(file)) {
    try {
      for (const tool of JSON.parse(read(file)).tools ?? []) toolSlugCache.add(tool.slug);
    } catch {
      fail('src/data/tools.json is not valid JSON');
    }
  }
  return toolSlugCache;
}

function frontList(front, field) {
  const inline = front.match(new RegExp(`^${field}:\\s*\\[([^\\]]*)\\]\\s*$`, 'm'));
  if (inline) {
    return inline[1].split(',').map((item) => item.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  }
  const block = front.match(new RegExp(`^${field}:\\s*\\n((?:\\s+-\\s+.*\\n?)+)`, 'm'));
  if (!block) return [];
  return block[1].split('\n').map((line) => line.replace(/^\s+-\s+/, '').trim().replace(/^["']|["']$/g, '')).filter(Boolean);
}

function toolLinkIssues(body, front, relative, draft = false) {
  const section = sectionBetween(body, '## Tools used', (line) => line.startsWith('## '));
  if (section) {
    const tables = markdownTables(section);
    if (tables.length === 0) {
      fail(`${relative} Tools used needs a table with headers "${TOOL_TABLE_HEADERS.join(' | ')}"`);
    }
    for (const table of tables) {
      if (table.headers.join('|') !== TOOL_TABLE_HEADERS.join('|')) {
        fail(`${relative} Tools used table headers must be "${TOOL_TABLE_HEADERS.join(' | ')}" (found "${table.headers.join(' | ')}")`);
      }
    }
    const links = [...section.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => match[1]);
    if (!links.some((link) => !/^https:\/\/(www\.)?kali\.org\//.test(link))) {
      fail(`${relative} Tools used must link at least one official repo or project site`);
    }
    for (const link of links) {
      if (/kali\.org/.test(link) && !/^https:\/\/www\.kali\.org\/tools\//.test(link)) {
        fail(`${relative} Tools used links a Kali page that is not under https://www.kali.org/tools/ (${link})`);
      }
    }
  }
  const known = knownToolSlugs();
  const listed = frontList(front, 'tools');
  for (const slug of listed) {
    if (!known.has(slug)) fail(`${relative} front matter lists unknown tool "${slug}" (add it to src/data/tools.json)`);
  }
  // A scaffolded draft may still have an empty tools list; published pages must list their tools.
  if (listed.length === 0 && !draft) fail(`${relative} is a closing-the-loop page and lists no tools in front matter`);
}

function hubFieldIssues(front, relative) {
  const hubsFile = path.join(root, 'src/data/hubs.ts');
  if (!fs.existsSync(hubsFile)) return;
  const hubSource = read(hubsFile);
  const known = new Set([...hubSource.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((match) => match[1]));
  for (const field of ['topics', 'series']) {
    for (const slug of frontList(front, field)) {
      if (!known.has(slug)) fail(`${relative} front matter lists unknown ${field} slug "${slug}" (see src/data/hubs.ts)`);
    }
  }
}

function checkTightenedNotes(relative, body, html, allowClosedLoop = false) {
  headingOrderIssues(body, relative, allowClosedLoop);
  timelineCellIssues(body, relative);
  detectionFenceIssues(body, relative);
  proseArrowIssues(body, relative);
  if (html) detectionHtmlIssues(html, relative);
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
  const closedLoopPage = /^format:\s*["']?closed-loop["']?\s*$/m.test(front);
  const draft = /^draft:\s*true\s*$/m.test(front);
  return { slug: slugMatch ? slugMatch[1] : '', youtubeEmpty, closedLoop: closedLoopPage, draft };
}

const episodeFiles = fs.existsSync(episodesDir)
  ? fs
      .readdirSync(episodesDir)
      .filter((name) => name.endsWith('.md'))
      .map((name) => path.join(episodesDir, name))
  : [];
if (episodeFiles.length === 0) fail('no episode markdown files found in src/content/episodes');

for (const file of episodeFiles) {
  const source = read(file);
  const info = checkEpisodeMarkdown(file, source);
  if (!info?.slug) continue;
  const built = path.join(dist, 'episodes', info.slug, 'index.html');
  const html = fs.existsSync(built) ? read(built) : '';
  if (html) {
    const relative = path.relative(root, built);
    if (!html.includes('class="timeline"')) {
      fail(`${relative} is missing the timeline component (check the Time (UTC) | Event | Who says so table)`);
    }
    if (!html.includes('How this was made')) fail(`${relative} is missing the "How this was made" callout`);
    if (!info.youtubeEmpty && !html.includes('Watch the video')) {
      fail(`${relative} is missing the video link`);
    }
  }
  if (!LEGACY_NOTES_SLUGS.has(info.slug)) {
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    checkTightenedNotes(path.relative(root, file), body, html, info.closedLoop);
  }
  const front = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const relative = path.relative(root, file);
  hubFieldIssues(front, relative);
  if (info.closedLoop) {
    const body = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    closedLoopHeadingIssues(body, relative);
    toolLinkIssues(body, front, relative, info.draft);
    if (html && !info.draft && !html.includes('class="episode-library"')) {
      fail(`dist/episodes/${info.slug}/index.html is missing the topics and tools links for a closing-the-loop episode`);
    }
  }
}


if (failures.length > 0) {
  for (const message of failures) console.error(`check: ${message}`);
  process.exit(1);
}

console.log(`check: ${sourceFiles.length} source files and built site look clean`);
