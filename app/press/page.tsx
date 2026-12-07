import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PremiumPage from '../components/PremiumPage';
import styles from '../premium.module.css';

export const metadata: Metadata = {
  title: 'Press & Partnerships | Griot Reels',
  alternates: { canonical: '/press' },
};

const materials = [
  ['Griot Reels logo', '/logo.png'],
  ['Flagship exterior concept', '/flagship/center.webp'],
  ['Pool and terrace concept', '/flagship/rear-terrace.webp'],
] as const;

export default function Press() {
  return <PremiumPage title="Press & partnerships"
    intro="Griot Reels brings together original African and diaspora films, music, dining, and entertainment coverage. The Griot Reels Center is a proposed flagship for those four businesses.">
    <section className={styles.section} aria-labelledby="materials">
      <h2 id="materials">Press materials</h2>
      <p><Link href="/vision">Explore the proposed spaces and partnership vision ↗</Link></p>
      <Image className={styles.pressImage} src="/flagship/center.webp" alt="Proposed Griot Reels Center exterior" width={1774} height={887} sizes="(max-width: 800px) 92vw, 62vw" />
      <ul className={styles.linkList}>{materials.map(([title, href]) => <li key={href}><a href={href} download>{title}</a></li>)}</ul>
    </section>
    <section className={styles.section} aria-labelledby="collaborate">
      <h2 id="collaborate">Explore a collaboration</h2>
      <p className={styles.note}>Prepare a brief for your team covering the location, audience, and kind of partnership you have in mind.</p>
      <ul className={styles.linkList}>
        <li><Link href="/plan?type=venue">Prepare a partner venue brief</Link></li>
        <li><Link href="/plan?type=sponsor">Prepare a sponsorship brief</Link></li>
        <li><Link href="/plan?type=franchise">Prepare a franchise interest brief</Link></li>
      </ul>
    </section>
  </PremiumPage>;
}
