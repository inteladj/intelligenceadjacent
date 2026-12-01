import data from '../data/podcast.json';

export type PodcastEpisode = (typeof data.episodes)[number];

/** Podcast episodes, newest episode number first. */
export function getPodcastEpisodes(): PodcastEpisode[] {
  return [...data.episodes].sort((a, b) => b.episodeNumber - a.episodeNumber);
}

export const podcast = data;

export function formatDuration(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function formatMegabytes(bytes: number): string {
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}
