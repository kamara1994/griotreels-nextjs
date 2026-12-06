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
      <figure className={styles.wing}>
        <Image src={`/flagship/wing-${entry.slug}.webp`} alt={`Exterior concept of the ${entry.name} wing at Griot Reels Center`}
          width={1400} height={788} sizes="100vw" preload />
        <figcaption>Griot Reels Center · {entry.name} wing concept</figcaption>
      </figure>
      <section className={styles.divisionIntro}>
        <div>
          <p className={styles.label}>{entry.category}</p>
          <h1>Griot Reels {entry.name}</h1>
          <p className={styles.headline}>{entry.headline}</p>
          <p>{entry.description}</p>
          <div className={styles.divisionActions}>
            <Link className={styles.action} href={`/reserve?experience=${entry.slug === 'kitchen' ? 'private-dining' : entry.slug}`}>Plan a booking</Link>
            {entry.action && <Link className={styles.divisionSecondary} href={entry.action.href}>{entry.action.label}</Link>}
          </div>
        </div>
        <figure className={styles.heroImage}>
          <div>
            <Image src={divisionImage(entry.slug)} alt={entry.imageAlt} fill
              sizes="(max-width: 850px) 90vw, 45vw" />
          </div>
          <figcaption>Interior concept</figcaption>
        </figure>
      </section>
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
