import Link from 'next/link';
import Image from 'next/image';
import type { PublicRelease } from '../lib/releases';

export default function FeaturedRelease({ release }: { release?: PublicRelease }) {
  if (!release) return null;
  return <section className="featured-release" aria-labelledby="featured-title">
    <Image src={release.thumbnailUrl} alt="" fill sizes="100vw" priority />
    <div className="featured-overlay" />
    <div className="featured-copy"><p className="eyebrow">FEATURED RELEASE</p><p className="featured-series">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</p><h2 id="featured-title">{release.title}</h2><p>{release.synopsis}</p><Link href={`/releases/${release.slug}`}>ENTER THE STORY <span>↗</span></Link></div>
  </section>;
}
