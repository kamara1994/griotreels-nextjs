import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FlagshipTour from './components/FlagshipTour';
import LegacyCinemaLinks from './components/LegacyCinemaLinks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { divisionImage, divisions } from './group/divisions';
import cards from './group/group.module.css';
import styles from './home.module.css';

const title = 'Griot Reels Center | Cinema, Music, Kitchen & Live';
const description = 'Explore Griot Reels Cinema, Music, Kitchen, and Live, and see the vision for Griot Reels Center.';
const flagshipImage = '/flagship/center.webp';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', title, description, url: '/', images: [flagshipImage] },
  twitter: { card: 'summary_large_image', title, description, images: [flagshipImage] },
};

export default function Home() {
  return <>
    <Navbar />
    <LegacyCinemaLinks />
    <main id="main-content" className={styles.home}>
      <header className={styles.hero}>
        <div className={styles.heroImage}>
          <Image src={flagshipImage} fill sizes="100vw" preload
            alt="Architectural concept for Griot Reels Center with terraced charcoal stone, a glass entrance, and a landscaped plaza" />
        </div>
        <div className={styles.heroCopy}>
          <h1>Griot Reels <span>Center</span></h1>
          <p>A flagship concept bringing African and diaspora film, music, food, and live culture together.</p>
          <div className={styles.heroLinks}>
            <a href="#flagship">Explore the center</a>
            <a href="#businesses">Browse the businesses</a>
          </div>
        </div>
      </header>
      <section id="businesses" className={styles.businesses} aria-labelledby="business-title">
        <h2 id="business-title">Griot Reels businesses</h2>
        <div className={cards.grid}>
          {divisions.map((division) => (
            <Link key={division.slug} href={`/group/${division.slug}`} className={cards.card}>
              <div className={cards.cardImage}>
                <Image src={divisionImage(division.slug)} alt="" fill
                  sizes="(max-width: 700px) 90vw, (max-width: 1400px) 45vw, 640px" />
              </div>
              <div className={cards.cardCopy}>
                <p className={cards.label}>{division.category}</p>
                <h3 className={styles.cardTitle}>{division.name}</h3>
                <p>{division.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <FlagshipTour />
    </main>
    <Footer />
  </>;
}
