import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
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
      <header className={styles.front}>
        <Image src={flagshipImage} width={1774} height={887} sizes="100vw" preload
          alt="Full front elevation of Griot Reels Center, with the cinema and Sound Hall on the left and Kitchen on the right" />
      </header>
      <section className={styles.rear} aria-labelledby="rear-title">
        <figure>
          <Image src="/flagship/rear-terrace.webp" width={1600} height={900} sizes="100vw"
            alt="Rear of Griot Reels Center with a raised pool and spa on the left, an outdoor kitchen under a pergola on the right, and a sunken fire lounge in front" />
          <figcaption id="rear-title">Rear view · Pool and terraces</figcaption>
        </figure>
      </section>
      <section className={styles.homeIntro} aria-labelledby="center-title">
        <h1 id="center-title">Griot Reels Center</h1>
        <p>A flagship concept bringing African and diaspora film, music, food, and live culture together.</p>
        <div className={styles.heroLinks}>
          <Link href="/reserve">Reservations</Link>
          <a href="#flagship">Explore the spaces</a>
        </div>
      </section>
      <nav id="businesses" className={styles.businessDirectory} aria-label="Explore the four businesses">
        {divisions.map(({ slug, name, category }) => (
          <Link key={slug} href={`/group/${slug}`}>
            <strong>{name}</strong>
            <span>{category}</span>
          </Link>
        ))}
      </nav>
      <FlagshipTour />
    </main>
    <Footer />
  </>;
}
