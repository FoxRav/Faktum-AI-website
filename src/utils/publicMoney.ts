import { getCollection, type CollectionEntry } from 'astro:content';
import { AREAS, areaPath, covers, getArea, type Area } from '../data/areas';

export type MoneyStory = CollectionEntry<'publicMoney'>;

/** Published stories, newest first. A county includes the stories of its cities. The local dev server also shows drafts. */
export async function getMoneyStories(area?: string): Promise<MoneyStory[]> {
  const stories = await getCollection(
    'publicMoney',
    ({ data }) => (import.meta.env.DEV || data.status === 'published') && (!area || covers(area, data.area)),
  );
  return stories.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

export function storyPath(story: MoneyStory): string {
  return `${areaPath(getArea(story.data.area))}${story.id}/`;
}

export async function getAreasWithCounts(): Promise<(Area & { count: number })[]> {
  const stories = await getMoneyStories();
  return AREAS.map((area) => ({ ...area, count: stories.filter((s) => covers(area.slug, s.data.area)).length }));
}
