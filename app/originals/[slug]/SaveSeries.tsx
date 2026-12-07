'use client';

import { useSyncExternalStore, useState } from 'react';
import styles from '../../premium.module.css';

import { readWatchlist, watchlistKey } from '../watchlist';

function subscribe(notify: () => void) {
  window.addEventListener('storage', notify);
  window.addEventListener(watchlistKey, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(watchlistKey, notify);
  };
}

export default function SaveSeries({ slug }: { slug: string }) {
  const saved = useSyncExternalStore(subscribe, () => readWatchlist().includes(slug), () => false);
  const [message, setMessage] = useState('');

  function toggle() {
    try {
      const list = readWatchlist();
      const next = list.includes(slug) ? list.filter((item) => item !== slug) : [...list, slug];
      localStorage.setItem(watchlistKey, JSON.stringify(next));
      window.dispatchEvent(new Event(watchlistKey));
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
