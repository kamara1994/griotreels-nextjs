import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PremiumPage from '../../components/PremiumPage';
import { originals } from '../../lib/experiences';
import { getPublicReleases } from '../../lib/releases';
import SaveSeries from './SaveSeries';
import styles from '../../premium.module.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return originals.map(({ slug }) => ({ slug }));
}

async function getStory(params: Props['params']) {
  const { slug } = await params;
  const story = originals.find((item) => item.slug === slug);
  if (!story) notFound();
  return story;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getStory(params);
  return { title: `${story.title} | Griot Reels Originals`, description: story.description,
    alternates: { canonical: `/originals/${story.slug}` }, openGraph: { images: [story.image] } };
}

export default async function Original({ params }: Props) {
  const story = await getStory(params);
  const releases = (await getPublicReleases()).filter(({ seriesTitle }) =>
    typeof seriesTitle === 'string' && seriesTitle.trim().toLowerCase() === story.title.toLowerCase());

  return <PremiumPage title={story.title} intro={story.description}>
    <section className={styles.story}>
      <Image src={story.image} alt={`${story.title} concept poster`} width={720} height={1080} sizes="(max-width: 680px) 85vw, 340px" preload />
      <div>
        <p className={styles.label}>{story.themes}</p>
        <h2>{releases.length ? 'Watch the series' : 'Premiere date pending'}</h2>
        {releases.length ? <ul className={styles.linkList}>
          {releases.map((release) => <li key={release.slug}><Link href={`/releases/${encodeURIComponent(release.slug)}`}>{release.title}</Link></li>)}
        </ul> : <p>Explore the series concept while release information is being prepared.</p>}
        <SaveSeries slug={story.slug} />
        <p><Link href="/originals#watchlist">See my watchlist</Link></p>
      </div>
    </section>
  </PremiumPage>;
}
