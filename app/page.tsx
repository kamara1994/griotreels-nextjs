import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ArchitectureViews from './components/ArchitectureViews';
import LegacyCinemaLinks from './components/LegacyCinemaLinks';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { divisions } from './group/divisions';
import { visionCover } from './group/vision-assets';
import styles from './center.module.css';

const title = 'Griot Reels Center | Cinema, Music, Kitchen & Live';
const description = 'Step inside a proposed home for Sierra Leonean dining, African cinema, original music, and live culture.';
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/' },
  openGraph: { type: 'website', title, description, url: '/', images: ['/flagship/center.webp'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/flagship/center.webp'] },
};

export default function Home() {
  return <>
    <Navbar /><LegacyCinemaLinks />
    <main id="main-content" className={styles.center}>
      <ArchitectureViews />
      <section id="businesses" className={styles.wings} aria-labelledby="wings-title">
        <div className={styles.sectionTitle}><h2 id="wings-title">Explore the wings</h2><Link href="/visit">Tour by floor ↗</Link></div>
        <div className={styles.wingGrid}>
          {divisions.map(({slug, name, category}) => <Link key={slug} href={`/group/${slug}`} className={styles.wing}>
            <Image src={visionCover(slug)} alt={`The entrance to the ${name} wing`} width={1600} height={900} sizes="(max-width: 700px) 46vw, 23vw" />
            <span className={styles.wingName}>{name}<span aria-hidden="true">↗</span></span>
            <small>{category}</small>
          </Link>)}
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/vision">Explore the complete architectural vision ↗</Link></p>
      </section>
      <section id="flagship" className={styles.privateVisit}>
        <Image src="/flagship/vvip.webp" alt="A host at the covered arrival and the private lounge above the center" width={1600} height={900} sizes="(max-width: 700px) 100vw, 54vw" />
        <div><span className={styles.eyebrow}>Private hospitality</span><h2>A host from the moment you arrive.</h2>
        <p>The proposed VVIP experience begins at the rear entrance. A concierge meets your party at the covered walkway and escorts you by private lift to the top-floor lounge.</p>
        <Link className={styles.ruleLink} href="/reserve?experience=vvip">Plan a hosted arrival ↗</Link>
        <Link className={styles.ruleLink} href="/reserve?experience=presidential">Explore the Presidential Suite ↗</Link></div>
      </section>
      <div className={styles.lastLinks}><Link href="/reserve?experience=dinner-film">Plan dinner &amp; a film ↗</Link><Link href="/whats-on">What’s on ↗</Link><Link href="/plan">Plan a private event ↗</Link></div>
    </main><Footer />
  </>;
}
