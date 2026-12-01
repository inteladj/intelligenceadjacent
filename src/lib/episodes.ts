import { getCollection, type CollectionEntry } from 'astro:content';

export type Episode = CollectionEntry<'episodes'>;

function episodeNumber(value: string | undefined): number | null {
  const match = value?.match(/(\d+)/);
  if (!match) return null;
  return Number.parseInt(match[1], 10);
}

function compareEpisodes(a: Episode, b: Episode): number {
  const aNumber = episodeNumber(a.data.episode);
  const bNumber = episodeNumber(b.data.episode);
  if (aNumber !== null && bNumber !== null && aNumber !== bNumber) return bNumber - aNumber;
  if ((aNumber === null) !== (bNumber === null)) return aNumber === null ? 1 : -1;
  const byDate = b.data.date.getTime() - a.data.date.getTime();
  if (byDate !== 0) return byDate;
  return a.data.slug.localeCompare(b.data.slug);
}

export async function getEpisodes(): Promise<Episode[]> {
  const episodes = await getCollection('episodes', ({ data }) => data.draft !== true);
  const slugs = new Set<string>();
  for (const episode of episodes) {
    const { slug } = episode.data;
    if (slugs.has(slug)) {
      throw new Error(`Duplicate episode slug "${slug}".`);
    }
    slugs.add(slug);
  }
  return episodes.sort(compareEpisodes);
}

export function allTags(episodes: Episode[]): string[] {
  return [...new Set(episodes.flatMap((episode) => episode.data.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
}
