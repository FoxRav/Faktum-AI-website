import type { APIRoute } from 'astro';
import { buildFeed } from '../../utils/rss';

export const GET: APIRoute = ({ site }) => buildFeed('en', site);
