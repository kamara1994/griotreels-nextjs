import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import DivisionMenu from '../DivisionMenu';
import Footer from '../../components/Footer';
import { divisions } from '../divisions';
import styles from '../group.module.css';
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
  const images = [{ url: `/flagship/wing-${entry.slug}.webp`, alt: `Griot Reels ${entry.name} exterior concept` }];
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
  const explore = {
    cinema: { href: '#showtimes', label: 'Movies & showtimes' },
    kitchen: { href: '#signature-dishes', label: 'View signature dishes' },
    music: { href: '#studio-services', label: 'Explore studio services' },
    live: { href: '#editorial', label: 'Visit the newsroom' },
  }[entry.slug];
  const frontImage = entry.slug === 'kitchen'
    ? { src: '/experience/dish-grill.webp', alt: 'Chargrilled chicken, jollof rice, and fried plantains', width: 960, height: 720 }
    : entry.slug === 'cinema'
      ? { src: '/group/cinema.webp', alt: entry.imageAlt, width: 1600, height: 900 }
      : null;
  return <>
    <Navbar division={entry.slug} />
    <main id="main-content" className={styles.microsite} data-division={entry.slug}>
      <div className={styles.micrositeNav}>
        <p>Griot Reels {entry.name}</p>
        <DivisionMenu division={entry.slug} current="overview" />
      </div>
      <section className={styles.divisionLanding} aria-label={`About Griot Reels ${entry.name}`}>
        <header className={styles.wingIntro}>
          <p className={styles.label}>{entry.category}</p>
          <h1>Griot Reels {entry.name}</h1>
          <p>{entry.description}</p>
          <div className={styles.divisionActions}>
            <a className={styles.action} href={explore.href}>{explore.label}</a>
            <Link className={styles.divisionSecondary}
              href={`/reserve?experience=${entry.slug === 'kitchen' ? 'private-dining' : entry.slug}`}>
              {entry.slug === 'cinema' ? 'Plan a screening' : entry.slug === 'music' ? 'Plan a studio session' : entry.slug === 'kitchen' ? 'Plan a private dinner' : 'Plan a broadcast'}
            </Link>
          </div>
        </header>
        <figure className={styles.wing}>
          {frontImage ? <>
            <Image {...frontImage} sizes="(max-width: 850px) 94vw, 63vw" preload />
            <figcaption>{entry.slug === 'kitchen' ? 'Chargrilled chicken & jollof · Menu concept' : 'Cinema auditorium · Venue concept'}</figcaption>
          </> : <>
            <Image src={`/flagship/wing-${entry.slug}.webp`} alt={`Exterior concept of the ${entry.name} wing at Griot Reels Center`}
              width={1600} height={900} sizes="(max-width: 850px) 94vw, 63vw" preload />
            <figcaption>{entry.name} wing · Exterior concept</figcaption>
          </>}
        </figure>
      </section>
      {sections[entry.slug]}
      {frontImage && <figure className={`${styles.wing} ${styles.venueExterior}`}>
        <Image src={`/flagship/wing-${entry.slug}.webp`} alt={`Exterior concept of the ${entry.name} wing at Griot Reels Center`}
          width={1600} height={900} sizes="(max-width: 850px) 94vw, 65vw" />
        <figcaption>{entry.name} wing · Exterior concept</figcaption>
      </figure>}
    </main>
    <Footer />
  </>;
}
