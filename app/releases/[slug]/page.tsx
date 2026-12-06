import DivisionMenu from '../../group/DivisionMenu';
import groupStyles from '../../group/group.module.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import { getPublicRelease } from '../../lib/releases';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const release = await getPublicRelease((await params).slug);
  if (!release) return { title: 'Story not found | Griot Reels' };
  return { title: `${release.title} | Griot Reels`, description: release.synopsis, alternates: { canonical: `/releases/${encodeURIComponent(release.slug)}` }, openGraph: { images: [release.thumbnailUrl] } };
}

export default async function ReleasePage({ params }: Props) {
  const release = await getPublicRelease((await params).slug);
  if (!release) notFound();
  const date = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(release.publishedAt));
  const structuredData = { '@context': 'https://schema.org', '@type': 'VideoObject', name: release.title, description: release.synopsis, thumbnailUrl: release.thumbnailUrl, uploadDate: release.publishedAt, contentUrl: release.videoUrl, publisher: { '@type': 'Organization', name: 'Griot Reels', url: 'https://www.griotreels.com' } };
  return <div><Navbar division="cinema" /><div className={groupStyles.contextMenu}><DivisionMenu division="cinema" current="releases" /></div><main id="main-content" className="release-page"><section className="release-hero"><Image src={release.thumbnailUrl} alt="" fill sizes="100vw" priority /><div /><div><Link href="/releases">← ALL RELEASES</Link><p className="eyebrow">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</p><h1>{release.title}</h1><p>{release.synopsis}</p><a className="watch-release" href={release.videoUrl} target="_blank" rel="noreferrer">WATCH NOW <span>↗</span></a></div></section><section className="release-notes"><div><span>RELEASED</span><strong>{date}</strong></div>{release.creator && <div><span>CREATED BY</span><strong>{release.creator}</strong></div>}{release.language && <div><span>LANGUAGE</span><strong>{release.language}</strong></div>}{release.durationSeconds && <div><span>RUN TIME</span><strong>{Math.ceil(release.durationSeconds / 60)} minutes</strong></div>}</section></main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Footer /></div>;
}
