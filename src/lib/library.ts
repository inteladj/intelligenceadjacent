import toolsData from '../data/tools.json';
import { hubs, hubPath, type Hub } from '../data/hubs';
import { getEpisodes, type Episode } from './episodes';

/**
 * Episodes from the closing-the-loop direction set `format: closed-loop` in their front matter.
 * Every episode without that field is a news-era episode and is listed in the News archive.
 * The episode URL (/episodes/<slug>/) is the same for both.
 */
export function isClosedLoop(episode: Episode): boolean {
  return episode.data.format === 'closed-loop';
}

export async function getClosedLoopEpisodes(): Promise<Episode[]> {
  return (await getEpisodes()).filter(isClosedLoop);
}

export async function getNewsArchiveEpisodes(): Promise<Episode[]> {
  return (await getEpisodes()).filter((episode) => !isClosedLoop(episode));
}

export function getHubs(kind?: Hub['kind']): Hub[] {
  return kind ? hubs.filter((hub) => hub.kind === kind) : hubs;
}

export { hubPath };
export type { Hub };

export function episodeInHub(episode: Episode, hub: Hub): boolean {
  const listed = hub.kind === 'series' ? episode.data.series : episode.data.topics;
  if (listed.includes(hub.slug)) return true;
  return episode.data.tags.some((tag) => hub.tags.includes(tag));
}

export async function episodesInHub(hub: Hub): Promise<Episode[]> {
  return (await getEpisodes()).filter((episode) => episodeInHub(episode, hub));
}

export async function hubsForEpisode(episode: Episode): Promise<Hub[]> {
  return hubs.filter((hub) => episodeInHub(episode, hub));
}

export interface Tool {
  slug: string;
  name: string;
  purpose: 'demo' | 'detect' | 'both';
  summary: string;
  official: string;
  kali?: string;
}

export const kaliCatalog = toolsData.catalog;

export function getTools(): Tool[] {
  return [...(toolsData.tools as Tool[])].sort((a, b) => a.name.localeCompare(b.name));
}

export function toolPath(tool: Tool): string {
  return `/tools/${tool.slug}/`;
}

export function purposeLabel(purpose: Tool['purpose']): string {
  if (purpose === 'demo') return 'Demo the risk';
  if (purpose === 'detect') return 'Detect it';
  return 'Demo and detect';
}

export async function episodesUsingTool(tool: Tool): Promise<Episode[]> {
  return (await getEpisodes()).filter((episode) => episode.data.tools.includes(tool.slug));
}

export function toolsForEpisode(episode: Episode): Tool[] {
  const tools = getTools();
  return episode.data.tools
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is Tool => Boolean(tool));
}
