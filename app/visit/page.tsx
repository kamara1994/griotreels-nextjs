import type { Metadata } from 'next';
import PremiumPage from '../components/PremiumPage';
import FlagshipTour from '../components/FlagshipTour';
import FloorTour from './FloorTour';
import styles from '../premium.module.css';

export const metadata: Metadata = {
  title: 'Tour Griot Reels Center | Griot Reels',
  alternates: { canonical: '/visit' },
};

export default function Visit() {
  return <PremiumPage title="Tour Griot Reels Center"
    intro="Explore the proposed flagship from its public entrance to the top-floor lounge. The images depict the venue concept.">
    <section className={styles.section} aria-labelledby="walkthrough">
      <h2 id="walkthrough">Flagship walkthrough</h2>
      <p className={styles.note}>A silent walkthrough through architectural concept renderings.</p>
      <video className={styles.video} controls playsInline preload="none" poster="/flagship/center.webp" aria-label="Flagship architectural walkthrough">
        <source src="/flagship/walkthrough.mp4" type="video/mp4" />
      </video>
      <details className={styles.transcript}>
        <summary>Walkthrough description</summary>
        <p>The opening shows the front of Griot Reels Center at dusk. The Kitchen atrium leads toward the box office. The video then moves to the cinema entrance, Music studio wing, and Live newsroom, followed by the Conference Hall and private VVIP arrival. It ends at the rear pool terrace.</p>
      </details>
    </section>
    <FloorTour />
    <FlagshipTour />
  </PremiumPage>;
}
