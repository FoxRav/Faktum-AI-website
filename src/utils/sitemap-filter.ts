import { readdirSync, readFileSync } from 'node:fs';
import { covers } from '../data/areas';

/** Exact paths excluded from @astrojs/sitemap (index pages, thin pages). */
const EXCLUDED_EXACT_PATHS = [
  '/haastattelut',
  '/en/interviews',
  '/mediakortti',
  '/en/media-kit',
  '/mainosta',
  '/en/advertise',
] as const;

const STORY_DIR = new URL('../content/julkinen-raha/', import.meta.url);

/** Area pages without a published story are noindex, so they stay out of the sitemap too. */
function isEmptyAreaPage(pathname: string): boolean {
  const area = pathname.match(/^\/julkinen-raha\/([^/]+)$/)?.[1];
  if (!area) return false;
  return !readdirSync(STORY_DIR).some((file) => {
    const text = readFileSync(new URL(file, STORY_DIR), 'utf8').replaceAll('\r', '');
    const storyArea = text.match(/\narea: (\S+)\n/)?.[1];
    return storyArea !== undefined && covers(area, storyArea) && text.includes('\nstatus: published\n');
  });
}

export function shouldIncludeInSitemap(pageUrl: string): boolean {
  const pathname = new URL(pageUrl).pathname.replace(/\/$/, '') || '/';
  if (EXCLUDED_EXACT_PATHS.includes(pathname as (typeof EXCLUDED_EXACT_PATHS)[number])) {
    return false;
  }

  return !isEmptyAreaPage(pathname);
}
