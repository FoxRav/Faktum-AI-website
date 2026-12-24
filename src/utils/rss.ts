import rss from '@astrojs/rss';
import type { Locale } from '../i18n/config';
import { contactPath, homePath } from '../i18n/paths';
import { t } from '../i18n/ui';
import { getAllArticles, getArticleUrl, getCategoryLabel } from './content';

export async function buildFeed(locale: Locale, site?: URL) {
  const articles = await getAllArticles(locale);
  return rss({
    title: t(locale, 'homeMetaTitle'),
    description: t(locale, 'homeMetaDescription'),
    site: new URL(homePath(locale), site ?? 'https://www.faktum-ai.com'),
    customData: `<language>${locale === 'fi' ? 'fi-FI' : 'en'}</language>`,
    items: [
      // The service introduction keeps the same permalink and GUID across builds.
      {
        title: t(locale, 'rssTitle'),
        description: t(locale, 'rssIntro'),
        link: contactPath(locale),
        categories: [t(locale, 'navServices')],
      },
      ...articles.map((article) => ({
        title: article.data.title,
        description: article.data.description,
        pubDate: article.data.date,
        link: getArticleUrl(article),
        categories: [getCategoryLabel(article), ...article.data.tags],
      })),
    ],
  });
}
