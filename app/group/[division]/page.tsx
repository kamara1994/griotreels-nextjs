import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import DivisionMenu from '../DivisionMenu';
import Footer from '../../components/Footer';
import { divisions } from '../divisions';
import styles from '../group.module.css';
import WingOpening from '../WingOpening';
import VisionGallery from '../VisionGallery';
import { visionImages, visionCover } from '../vision-assets';
import { CinemaExperience, KitchenMenu, LiveExperience, MusicExperience } from '../BusinessExperiences';

type Props = { params: Promise<{ division: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return divisions.map(({ slug }) => ({ division: slug }));
}

async function resolveDivision(params: Props['params']) {
  const { division } = await params;
  const entry = divisions.find(({ slug }) => slug === division);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await resolveDivision(params);
  const title = `Griot Reels ${entry.name}`;
  const url = `/group/${entry.slug}`;
  const images = [{ url: visionCover(entry.slug), alt: `Griot Reels ${entry.name} exterior concept` }];
  return {
    title,
    description: entry.description,
    alternates: { canonical: url },
    openGraph: { title, description: entry.description, url, images },
    twitter: { card: 'summary_large_image', title, description: entry.description, images },
  };
}

export default async function DivisionPage({ params }: Props) {
  const entry = await resolveDivision(params);
  const sections = {
    cinema: <CinemaExperience />,
    kitchen: <KitchenMenu />,
    music: <MusicExperience />,
    live: <LiveExperience />,
  };
  return <>
    <Navbar division={entry.slug} />
    <main id="main-content" className={styles.microsite} data-division={entry.slug}>
      <div className={styles.micrositeNav}>
        <p>Griot Reels {entry.name}</p>
        <DivisionMenu division={entry.slug} current="overview" />
      </div>
      <WingOpening division={entry.slug} />
      <VisionGallery name={entry.name} items={visionImages(entry.slug)} />
      {sections[entry.slug]}
      <section className={styles.wingVisit} aria-label={`Visit the ${entry.name} wing`}>
        <Image src={visionCover(entry.slug)} alt={`Architectural concept of the ${entry.name} entrance`}
          width={1600} height={900} sizes="(max-width: 700px) 100vw, 55vw" />
        <div><h2>The {entry.name} wing</h2><p>{entry.description}</p><Link href="/visit">Tour the Center ↗</Link></div>
      </section>
    </main>
    <Footer />
  </>;
}
