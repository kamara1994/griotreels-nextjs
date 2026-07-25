export type PublicCreator = {
  slug: string;
  name: string;
  role: string;
  biography: string;
  imageUrl?: string;
  location?: string;
  websiteUrl?: string;
};

type CreatorManifest = { creators?: PublicCreator[] };
const publicMediaHost = 'media.griotreels.com';

function isCreator(value: unknown): value is PublicCreator {
  if (!value || typeof value !== 'object') return false;
  const creator = value as Record<string, unknown>;
  if (!['slug', 'name', 'role', 'biography'].every((key) => typeof creator[key] === 'string')) return false;
  if (!creator.imageUrl) return true;
  try { const url = new URL(String(creator.imageUrl)); return url.protocol === 'https:' && url.hostname === publicMediaHost; } catch { return false; }
}

export async function getPublicCreators(): Promise<PublicCreator[]> {
  const catalogUrl = process.env.CREATOR_CATALOG_URL;
  if (!catalogUrl) return [];
  try {
    const response = await fetch(catalogUrl, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8_000) });
    if (!response.ok) return [];
    const manifest = await response.json() as CreatorManifest;
    return (manifest.creators ?? []).filter(isCreator);
  } catch {
    return [];
  }
}

export async function getPublicCreator(slug: string): Promise<PublicCreator | undefined> {
  return (await getPublicCreators()).find((creator) => creator.slug === slug);
}
