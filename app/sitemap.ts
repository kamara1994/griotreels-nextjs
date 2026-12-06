import type { MetadataRoute } from 'next';
import { divisions } from './group/divisions';
import { getPublicCreators } from './lib/creators';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.griotreels.com';
  const creators = await getPublicCreators();
  const groupPaths = divisions.flatMap(({ slug, tabs }) => [
    `/group/${slug}`,
    ...tabs.map((tab) => 'href' in tab ? tab.href : `/group/${slug}/${tab.slug}`),
  ]);
  const pages = [...new Set(['', '/privacy', '/terms', ...groupPaths])].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const, priority: path === '' ? 1 : 0.7 }));
  return [...pages, ...creators.map((creator) => ({ url: `${baseUrl}/creators/${creator.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }))];
}
