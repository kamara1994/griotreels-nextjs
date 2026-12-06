import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
import DivisionMenu from '../DivisionMenu';
import Footer from '../../components/Footer';
import { divisionImage, divisions } from '../divisions';
import styles from '../group.module.css';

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
            {entry.action && <Link className={styles.action} href={entry.action.href}>{entry.action.label}</Link>}
            <Link className={entry.action ? styles.divisionSecondary : styles.action}
              href={`/reserve?experience=${entry.slug === 'kitchen' ? 'private-dining' : entry.slug}`}>
              Plan a {entry.slug === 'cinema' ? 'screening' : entry.slug === 'music' ? 'studio session' : entry.slug === 'kitchen' ? 'private dinner' : 'broadcast'}
            </Link>
          </div>
        </header>
        <figure className={styles.wing}>
          <Image src={`/flagship/wing-${entry.slug}.webp`} alt={`Exterior concept of the ${entry.name} wing at Griot Reels Center`}
            width={1600} height={900} sizes="(max-width: 850px) 94vw, 63vw" preload />
          <figcaption>{entry.name} wing · Exterior concept</figcaption>
        </figure>
      </section>
      <figure className={`${styles.heroImage} ${styles.interior}`}>
        <div>
          <Image src={divisionImage(entry.slug)} alt={entry.imageAlt} fill sizes="(max-width: 850px) 90vw, 72vw" />
        </div>
        <figcaption>{entry.name} wing · Interior concept</figcaption>
      </figure>
      <section className={`${styles.details} ${styles.divisionDetails}`} aria-label={`${entry.name} overview`}>
        {entry.features.map(([name, description]) => (
          <article key={name}>
            <h2>{name}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
    <Footer />
  </>;
}
