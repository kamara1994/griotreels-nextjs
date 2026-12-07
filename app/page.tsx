import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ArchitectureViews from './components/ArchitectureViews';
import FlagshipTour from './components/FlagshipTour';
import LegacyCinemaLinks from './components/LegacyCinemaLinks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { businessHighlights } from './components/site-directory';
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
          <a href="#businesses">Business directory</a>
          <a href="#flagship">Venue tour</a>
        </nav>
      </header>
      <nav className={styles.intentLinks} aria-label="Explore Griot Reels experiences">
        <Link href="/originals"><strong>Watch</strong><span>Original films and series</span></Link>
        <Link href="/group/kitchen#signature-dishes"><strong>Dine</strong><span>Explore the Kitchen menu</span></Link>
        <Link href="/group/music#studio-services"><strong>Record</strong><span>Discover Music services</span></Link>
        <Link href="/whats-on"><strong>Attend</strong><span>Explore Griot programming</span></Link>
      </nav>
      <ArchitectureViews />
      <div className={styles.featureLinks}>
        <Link href="/visit">Tour the center by floor</Link>
        <Link href="/whats-on">Explore what’s on</Link>
      </div>
      <section id="businesses" className={styles.directory} aria-labelledby="business-title">
        <h2 id="business-title">Business directory</h2>
        <nav className={styles.businessDirectory} aria-label="Explore the four businesses">
          {divisions.map(({ slug, name }) => {
            const highlight = businessHighlights[slug];
            return <article key={slug} className={styles.highlight}>
              <Image src={highlight.image} alt="" width={320} height={180} sizes="(max-width: 600px) 44vw, 22vw" />
              <div>
                <h3><Link href={`/group/${slug}`}>{name}</Link></h3>
                <p>{highlight.description}</p>
                <Link className={styles.highlightLink} href={highlight.href}>{highlight.title}</Link>
              </div>
            </article>;
          })}
        </nav>
      </section>
      <FlagshipTour />
      <section className={styles.plannerCallout} aria-labelledby="planner-title">
        <div><h2 id="planner-title">Planning an event?</h2><p>Choose a space and prepare a booking brief for your group.</p></div>
        <Link href="/plan">Build an event brief</Link>
      </section>
    </main>
    <Footer />
  </>;
}
