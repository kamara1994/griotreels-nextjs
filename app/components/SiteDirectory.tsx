'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { findDestinations } from './site-directory';
import styles from './site-directory.module.css';

export default function SiteDirectory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState('');
  const matches = findDestinations(query);

  function open() {
    setQuery('');
    dialog.current?.showModal();
    input.current?.focus();
  }

  return <>
    <button type="button" className={styles.trigger} aria-haspopup="dialog" onClick={open}>
      <span className={styles.desktop}>Search</span><span className={styles.mobile}>Explore</span>
    </button>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId}>
      <header className={styles.header}>
        <h2 id={titleId}>Explore Griot Reels</h2>
        <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>Close</button>
      </header>
      <label className={styles.field}>
        <span>Search the site</span>
        <input ref={input} type="search" placeholder="Try jollof, studio, or VVIP" value={query}
          onChange={(event) => setQuery(event.target.value)} />
      </label>
      <p className={styles.count} role="status">{query.trim()
        ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`
        : 'Popular destinations'}</p>
      {matches.length ? <ul className={styles.results}>{matches.map(({ title, href, group }) => (
        <li key={href}>
          <Link href={href} prefetch={false} onClick={() => dialog.current?.close()}>
            <strong>{title}</strong><span>{group}</span>
          </Link>
        </li>
      ))}</ul> : <p className={styles.empty}>No pages match. Try a dish, studio service, or event space.</p>}
    </dialog>
  </>;
}
