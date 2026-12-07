import type { MetadataRoute } from 'next';
import { originals } from './lib/experiences';
import { divisions } from './group/divisions';
import { getPublicCreators } from './lib/creators';
import { getPublicReleases } from './lib/releases';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.griotreels.com';
  const [creators, releases] = await Promise.all([getPublicCreators(), getPublicReleases()]);
  const groupPaths = divisions.flatMap(({ slug, tabs }) => [
    `/group/${slug}`,
    ...tabs.map((tab) => 'href' in tab ? tab.href : `/group/${slug}/${tab.slug}`),
  ]);
  const pages = [...new Set(['', '/privacy', '/terms', '/visit', '/whats-on', '/plan', '/press', '/group/live/stories/kitchen-door', '/originals', ...originals.map(({ slug }) => `/originals/${slug}`), ...groupPaths])].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const, priority: path === '' ? 1 : 0.7 }));
  return [
    ...pages,
    ...creators.map((creator) => ({ url: `${baseUrl}/creators/${encodeURIComponent(creator.slug)}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...releases.map((release) => ({ url: `${baseUrl}/releases/${encodeURIComponent(release.slug)}`, lastModified: release.publishedAt, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
