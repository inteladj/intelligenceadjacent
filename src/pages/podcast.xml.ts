import type { APIContext } from 'astro';
import { getPodcastEpisodes, podcast } from '../lib/podcast';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cdata(value: string): string {
  return `<![CDATA[${value.replace(/\]\]>/g, ']]]]><![CDATA[>')}]]>`;
}

function htmlDescription(text: string): string {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => {
      const linked = esc(paragraph.trim()).replace(
        /(https?:\/\/[^\s<]+)/g,
        (url) => `<a href="${url}">${url}</a>`,
      );
      return `<p>${linked}</p>`;
    })
    .join('');
}

function rfc2822(iso: string): string {
  return new Date(iso).toUTCString().replace('GMT', '+0000');
}

export function GET(context: APIContext) {
  const site = (context.site ?? new URL(podcast.feed.link)).href;
  const episodes = getPodcastEpisodes();
  const newest = episodes.reduce(
    (latest, episode) => (episode.pubDate > latest ? episode.pubDate : latest),
    episodes[0]?.pubDate ?? new Date(0).toISOString(),
  );
  const f = podcast.feed;
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '<channel>',
    `<title>${esc(f.title)}</title>`,
    `<link>${esc(site)}</link>`,
    `<atom:link href="${esc(f.feedUrl)}" rel="self" type="application/rss+xml" />`,
    `<language>${esc(f.language)}</language>`,
    `<copyright>${esc(podcast.copyright)}</copyright>`,
    `<description>${esc(f.summary)}</description>`,
    `<lastBuildDate>${rfc2822(newest)}</lastBuildDate>`,
    `<image><url>${esc(podcast.coverUrl)}</url><title>${esc(f.title)}</title><link>${esc(site)}</link></image>`,
    `<itunes:author>${esc(f.author)}</itunes:author>`,
    `<itunes:summary>${esc(f.summary)}</itunes:summary>`,
    `<itunes:type>${esc(f.type)}</itunes:type>`,
    `<itunes:explicit>${f.explicit ? 'true' : 'false'}</itunes:explicit>`,
    `<itunes:image href="${esc(podcast.coverUrl)}" />`,
    `<itunes:category text="${esc(f.category)}" />`,
    '<itunes:category text="News"><itunes:category text="Tech News" /></itunes:category>',
    `<itunes:owner><itunes:name>${esc(f.ownerName)}</itunes:name><itunes:email>${esc(f.ownerEmail)}</itunes:email></itunes:owner>`,
  ];
  for (const episode of episodes) {
    lines.push(
      '<item>',
      `<title>${esc(episode.title)}</title>`,
      `<link>${esc(episode.notesUrl)}</link>`,
      `<guid isPermaLink="false">${esc(episode.guid)}</guid>`,
      `<pubDate>${rfc2822(episode.pubDate)}</pubDate>`,
      `<description>${esc(episode.description)}</description>`,
      `<content:encoded>${cdata(htmlDescription(episode.description))}</content:encoded>`,
      `<enclosure url="${esc(episode.mp3.url)}" length="${episode.mp3.bytes}" type="audio/mpeg" />`,
      `<itunes:title>${esc(episode.title)}</itunes:title>`,
      `<itunes:author>${esc(f.author)}</itunes:author>`,
      `<itunes:duration>${episode.mp3.durationSeconds}</itunes:duration>`,
      `<itunes:episode>${episode.episodeNumber}</itunes:episode>`,
      '<itunes:episodeType>full</itunes:episodeType>',
      '<itunes:explicit>false</itunes:explicit>',
      '</item>',
    );
  }
  lines.push('</channel>', '</rss>', '');
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
