'use client';

import { useEffect, useState } from 'react';
import styles from '../../premium.module.css';

import { readWatchlist, watchlistKey } from '../watchlist';

export default function SaveSeries({ slug }: { slug: string }) {
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { setSaved(readWatchlist().includes(slug)); }, [slug]);

  function toggle() {
    try {
      const list = readWatchlist();
      const next = list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];
      localStorage.setItem(watchlistKey, JSON.stringify(next));
      setSaved(next.includes(slug));
      setMessage(next.includes(slug) ? 'Saved on this device.' : 'Removed from this device.');
    } catch {
      setMessage('This browser could not save the series.');
    }
  }

  return <div className={styles.controls}>
    <button type="button" onClick={toggle} aria-pressed={saved}>{saved ? 'Saved to watchlist' : 'Save to watchlist'}</button>
    <span role="status" className={styles.note}>{message}</span>
  </div>;
}
