'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import styles from '../center.module.css';

const views = [
  { src: '/flagship/center.webp', alt: 'Complete façade of Griot Reels Center at dusk with the cinema, Kitchen, entrance, and reflecting pool', width: 1774, height: 887 },
  { src: '/flagship/rear-terrace.webp', alt: 'Garden terrace with a raised pool, covered outdoor kitchen, and sunken fire lounge', width: 1600, height: 900 },
];

export default function ArchitectureViews() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  function enlarge(index: number) { setSelected(index); dialog.current?.showModal(); }
  return <>
    <button id="front-view" className={styles.photoButton} onClick={() => enlarge(0)} aria-label="Enlarge the flagship architecture">
      <Image {...views[0]} alt={views[0].alt} sizes="100vw" preload />
    </button>
    <header className={styles.mast}>
      <div><span className={styles.eyebrow}>The flagship concept</span><h1>Griot Reels <em>Center</em></h1></div>
      <div className={styles.intro}><p>A home for African and diaspora stories, from the screening room to the Sierra Leonean table.</p>
        <a href="#businesses">Explore the four wings <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <nav className={styles.mobileDoors} aria-label="Enter a wing">{['Cinema', 'Music', 'Kitchen', 'Live'].map(name => <Link key={name} href={`/group/${name.toLowerCase()}`}>{name} ↗</Link>)}</nav>
    <section id="rear-view" className={styles.terrace}>
      <button className={styles.photoButton} onClick={() => enlarge(1)} aria-label="Enlarge the garden terrace"><Image {...views[1]} alt={views[1].alt} sizes="(max-width: 700px) 100vw, 70vw" /></button>
      <div><span className={styles.eyebrow}>The grounds</span><h2>On the<br /><em>terrace.</em></h2>
        <p>Beyond the atrium, the building opens onto water, an outdoor kitchen, and a sunken lounge gathered around the fire.</p>
        <Link className={styles.ruleLink} href="/visit">Inside the Center ↗</Link></div>
    </section>
    <dialog ref={dialog} className={styles.gallery} aria-label="Architectural gallery" onKeyDown={e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') setSelected(1 - selected);
    }}>
      <div><button onClick={() => setSelected(1 - selected)}>Switch photograph</button><button onClick={() => dialog.current?.close()}>Close ×</button></div>
      <Image {...views[selected]} alt={views[selected].alt} sizes="100vw" />
    </dialog>
  </>;
}
