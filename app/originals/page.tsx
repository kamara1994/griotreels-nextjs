import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Watchlist from './WatchlistPanel';
import PremiumPage from '../components/PremiumPage';
import { originals } from '../lib/experiences';
import styles from '../premium.module.css';

export const metadata: Metadata = {
  title: 'Original Series | Griot Reels',
  alternates: { canonical: '/originals' },
};

export default function Originals() {
  return <PremiumPage title="Griot Reels originals" intro="Explore the series in development and save the stories you want to follow.">
    <div className={`${styles.cardGrid} ${styles.posters}`}>
      {originals.map((story) => <article className={styles.card} key={story.slug}>
        <Image src={story.image} alt="" width={720} height={1080} sizes="(max-width: 680px) 90vw, 30vw" />
        <div><h2>{story.title}</h2><p>{story.themes}</p><Link href={`/originals/${story.slug}`}>Explore the series</Link></div>
      </article>)}
    </div>
    <Watchlist />
  </PremiumPage>;
}
