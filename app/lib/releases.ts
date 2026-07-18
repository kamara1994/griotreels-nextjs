export type PublicRelease = {
  slug: string;
  title: string;
  seriesTitle: string;
  synopsis: string;
  thumbnailUrl: string;
  videoUrl: string;
  durationSeconds?: number;
  publishedAt: string;
  creator?: string;
  language?: string;
  tags?: string[];
};

type ReleaseManifest = { releases?: PublicRelease[] };

function isRelease(value: unknown): value is PublicRelease {
  if (!value || typeof value !== 'object') return false;
  const release = value as Record<string, unknown>;
  return ['slug', 'title', 'thumbnailUrl', 'videoUrl', 'publishedAt'].every((key) => typeof release[key] === 'string');
}

export async function getPublicReleases(): Promise<PublicRelease[]> {
  const catalogUrl = process.env.RELEASE_CATALOG_URL;
  if (!catalogUrl) return [];

  try {
    const response = await fetch(catalogUrl, { next: { revalidate: 300 } });
    if (!response.ok) return [];
    const manifest = await response.json() as ReleaseManifest;
    return (manifest.releases ?? []).filter(isRelease).sort(
      (left, right) => Date.parse(right.publishedAt) - Date.parse(left.publishedAt)
    );
  } catch {
    return [];
  }
}

export async function getPublicRelease(slug: string): Promise<PublicRelease | undefined> {
  const releases = await getPublicReleases();
  return releases.find((release) => release.slug === slug);
}
