import type { Metadata } from 'next';
import Link from 'next/link';
import ArchitectureViews from './components/ArchitectureViews';
import FlagshipTour from './components/FlagshipTour';
import LegacyCinemaLinks from './components/LegacyCinemaLinks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { divisions } from './group/divisions';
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
      <header className={styles.homeIntro}>
        <div>
          <h1>Griot Reels <em>Center</em></h1>
          <p>A flagship concept for African and diaspora film, music, dining, and live culture.</p>
        </div>
        <nav className={styles.pageIndex} aria-label="On this page">
          <a href="#front-view">Architecture</a>
          <a href="#rear-view">Rear terrace</a>
          <a href="#flagship">Venue tour</a>
          <a href="#businesses">Business directory</a>
        </nav>
      </header>
      <ArchitectureViews />
      <FlagshipTour />
      <section id="businesses" className={styles.directory} aria-labelledby="business-title">
        <h2 id="business-title">Business directory</h2>
        <nav className={styles.businessDirectory} aria-label="Explore the four businesses">
          {divisions.map(({ slug, name, category, description }) => (
            <Link key={slug} href={`/group/${slug}`}>
              <strong>{name}</strong>
              <span>{category}</span>
              <p>{description}</p>
            </Link>
          ))}
        </nav>
      </section>
    </main>
    <Footer />
  </>;
}
