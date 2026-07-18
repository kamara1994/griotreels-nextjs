import type { MetadataRoute } from 'next';
import { getPublicCreators } from './lib/creators';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.griotreels.com';
  const creators = await getPublicCreators();
  const pages = ['', '/releases', '/creators', '/privacy', '/terms'].map((path) => ({ url: `${baseUrl}${path}`, lastModified: new Date(), changeFrequency: path === '' ? 'weekly' as const : 'monthly' as const, priority: path === '' ? 1 : 0.7 }));
  return [...pages, ...creators.map((creator) => ({ url: `${baseUrl}/creators/${creator.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6 }))];
}
