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
      <header className={styles.homeIntro}>
        <div>
          <h1>Griot Reels <em>Center</em></h1>
          <p>A flagship concept for African and diaspora film, music, dining, and live culture.</p>
        </div>
        <div className={styles.heroLinks}>
          <a href="#flagship">Explore the spaces</a>
          <Link href="/reserve">Reservations</Link>
        </div>
      </header>
      <section className={styles.architecture} aria-label="Flagship architecture">
        <figure className={styles.front}>
          <Image src={flagshipImage} width={1774} height={887} sizes="(max-width: 1500px) 96vw, 1440px" preload
            alt="Full front elevation of Griot Reels Center, with the cinema and Sound Hall on the left and Kitchen on the right" />
          <figcaption>Front view</figcaption>
        </figure>
        <figure className={styles.rear}>
          <Image src="/flagship/rear-terrace.webp" width={1600} height={900} sizes="(max-width: 800px) 96vw, (max-width: 1500px) 69vw, 1040px"
            alt="Rear of Griot Reels Center with a raised pool and spa on the left, an outdoor kitchen under a pergola on the right, and a sunken fire lounge in front" />
          <figcaption>
            <p className={styles.viewLabel}>Rear view</p>
            <h2>Pool and terraces</h2>
            <p>A raised pool and spa, a covered outdoor kitchen, and a sunken fire lounge. The private arrival is tucked along the side.</p>
          </figcaption>
        </figure>
      </section>
      <section id="businesses" className={styles.directory} aria-labelledby="business-title">
        <h2 id="business-title">Explore Griot Reels</h2>
        <nav className={styles.businessDirectory} aria-label="Explore the four businesses">
          {divisions.map(({ slug, name, category }) => (
            <Link key={slug} href={`/group/${slug}`}>
              <strong>{name}</strong>
              <span>{category}</span>
            </Link>
          ))}
        </nav>
      </section>
      <FlagshipTour />
    </main>
    <Footer />
  </>;
}
