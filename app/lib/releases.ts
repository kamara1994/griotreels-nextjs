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

const publicMediaHost = 'media.griotreels.com';

function isPublicMediaUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === publicMediaHost;
  } catch {
    return false;
  }
}

function isRelease(value: unknown): value is PublicRelease {
  if (!value || typeof value !== 'object') return false;
  const release = value as Record<string, unknown>;
  return typeof release.slug === 'string' && typeof release.title === 'string'
    && isPublicMediaUrl(release.thumbnailUrl) && typeof release.videoUrl === 'string'
    && Date.parse(String(release.publishedAt)) > 0;
}

export async function getPublicReleases(): Promise<PublicRelease[]> {
  const catalogUrl = process.env.RELEASE_CATALOG_URL;
  if (!catalogUrl) return [];

  try {
    const response = await fetch(catalogUrl, { next: { revalidate: 300 }, signal: AbortSignal.timeout(8_000) });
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
