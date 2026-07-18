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

function isCreator(value: unknown): value is PublicCreator {
  if (!value || typeof value !== 'object') return false;
  const creator = value as Record<string, unknown>;
  return ['slug', 'name', 'role', 'biography'].every((key) => typeof creator[key] === 'string');
}

export async function getPublicCreators(): Promise<PublicCreator[]> {
  const catalogUrl = process.env.CREATOR_CATALOG_URL;
  if (!catalogUrl) return [];
  try {
    const response = await fetch(catalogUrl, { next: { revalidate: 300 } });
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
