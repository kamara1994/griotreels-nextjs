import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '../../components/Navbar';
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
  const images = [{ url: divisionImage(entry.slug), alt: entry.imageAlt }];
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
    <Navbar />
    <main id="main-content" className={styles.shell}>
      <nav className={styles.subnav} aria-label="Griot Reels businesses">
        <Link href="/group">All businesses</Link>
        {divisions.map(({ slug, name }) => (
          <Link key={slug} href={`/group/${slug}`} aria-current={slug === entry.slug ? 'page' : undefined}>
            {name}
          </Link>
        ))}
      </nav>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.label}>{entry.category}</p>
          <h1>Griot Reels {entry.name}</h1>
          <p className={styles.headline}>{entry.headline}</p>
          <p>{entry.description}</p>
          {entry.action && <Link className={styles.action} href={entry.action.href}>{entry.action.label}</Link>}
        </div>
        <figure className={styles.heroImage}>
          <div>
            <Image src={divisionImage(entry.slug)} alt={entry.imageAlt} fill
              sizes="(max-width: 850px) 100vw, (max-width: 1400px) 55vw, 760px" preload />
          </div>
          <figcaption>Concept rendering</figcaption>
        </figure>
      </header>
      <section className={styles.details} aria-label={`${entry.name} overview`}>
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
