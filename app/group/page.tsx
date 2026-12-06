import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { divisionImage, divisions } from './divisions';
import styles from './group.module.css';

const description = 'Explore Griot Reels Cinema, Music, Kitchen, and Live.';

export const metadata: Metadata = {
  title: 'Explore Griot Reels | Cinema, Music, Kitchen & Live',
  description,
  alternates: { canonical: '/group' },
};

export default function GroupPage() {
  return <>
    <Navbar />
    <main id="main-content" className={styles.shell}>
      <header className={styles.intro}>
        <p className={styles.label}>Griot Reels Group</p>
        <h1>Explore Griot Reels.</h1>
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
