import { getCollection, type CollectionEntry } from 'astro:content';

export type VarhaStory = CollectionEntry<'varha'>;

/** Published stories, newest first. */
export async function getVarhaStories(): Promise<VarhaStory[]> {
  const stories = await getCollection('varha', ({ data }) => data.status === 'published');
  return stories.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

export function varhaPath(story: VarhaStory): string {
  return `/varha/${story.id}/`;
}
