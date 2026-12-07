'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { originals } from '../lib/experiences';
import { readWatchlist } from './watchlist';
import styles from '../premium.module.css';

export default function Watchlist() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    function refresh() { setSaved(readWatchlist()); }
    refresh();
    window.addEventListener('pageshow', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('pageshow', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  const stories = originals.filter(({ slug }) => saved.includes(slug));

  return <section id="watchlist" className={styles.section}>
    <h2>My watchlist</h2>
    {stories.length ? <ul className={styles.linkList}>
      {stories.map((story) => <li key={story.slug}><Link href={`/originals/${story.slug}`}>{story.title}</Link></li>)}
    </ul> : <p className={styles.note}>Save an original to find it here. Your list is stored on this device.</p>}
  </section>;
}
