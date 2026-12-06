import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import LegacyCinemaLinks from './components/LegacyCinemaLinks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { divisionImage, divisions } from './group/divisions';
import styles from './group/group.module.css';

const title = 'Griot Reels | Cinema, Music, Kitchen & Live';
const description = 'Explore Griot Reels Cinema, Music, Kitchen, and Live.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', title, description, url: '/', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

export default function Home() {
  return <>
    <Navbar />
    <LegacyCinemaLinks />
    <main id="main-content" className={styles.shell}>
      <header className={styles.intro}>
        <h1>Griot Reels</h1>
        <p>{description}</p>
      </header>
      <div className={styles.grid}>
        {divisions.map((division, index) => (
          <Link key={division.slug} href={`/group/${division.slug}`} className={styles.card}>
            <div className={styles.cardImage}>
              <Image src={divisionImage(division.slug)} alt="" fill
                sizes="(max-width: 700px) 90vw, (max-width: 1400px) 45vw, 640px"
                preload={index === 0} />
            </div>
            <div className={styles.cardCopy}>
              <p className={styles.label}>{division.category}</p>
              <h2>{division.name}</h2>
              <p>{division.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
    <Footer />
  </>;
}
