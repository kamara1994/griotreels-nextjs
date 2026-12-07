'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';
import type { VisionImage } from './vision-assets';
import styles from './vision.module.css';

export default function VisionGallery({ name, items }: { name: string; items: VisionImage[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  if (!items.length) return null;
  const current = items[index] || items[0];
  const move = (by: number) => setIndex(i => (i + by + items.length) % items.length);
  return <section className={styles.gallery} aria-labelledby={id}>
    <header className={styles.header}>
      <div><p className={styles.kicker}>Griot Reels {name} / Architectural vision</p><h2 id={id}>Step inside.</h2></div>
      <p>Explore the proposed spaces, one view at a time. These are illustrative architectural concepts, not photographs of completed facilities.</p>
    </header>
    <figure className={styles.figure}>
      <button type="button" className={styles.imageButton} onClick={() => dialog.current?.showModal()} aria-label={`Enlarge ${current.title}`}>
        <Image key={current.src} src={current.src} alt={current.title + ' — proposed architectural concept'} width={current.width} height={current.height} sizes="(max-width: 700px) 94vw, 88vw" />
        <span className={styles.expand}>View full image ↗</span>
      </button>
      <figcaption className={styles.caption}>
        <div><p className={styles.kicker}>{String(index + 1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</p><h3>{current.title}</h3><p>{current.caption}</p></div>
        {items.length > 1 && <div className={styles.controls}><button type="button" onClick={() => move(-1)} aria-label="Previous concept">←</button><button type="button" onClick={() => move(1)} aria-label="Next concept">→</button></div>}
      </figcaption>
    </figure>
    {items.length > 1 && <div className={styles.thumbnails} aria-label="Choose an architectural view">{items.map((item,i) =>
      <button key={item.src} type="button" aria-pressed={index === i} onClick={() => setIndex(i)} className={styles.thumb}>
        <Image src={item.src} alt="" width={item.width} height={item.height} sizes="160px" />
        <span>{String(i+1).padStart(2,'0')} · {item.title}</span>
      </button>
    )}</div>}
    <dialog ref={dialog} className={styles.dialog} aria-label="Enlarged architectural concept" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} onKeyDown={e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
    }}>
      <div className={styles.dialogBody}>
        <div className={styles.dialogTop}><span>{current.title} · Concept image</span><button type="button" onClick={() => dialog.current?.close()} aria-label="Close full image">×</button></div>
        <Image src={current.src} alt={current.title} width={current.width} height={current.height} sizes="95vw" />
        {items.length > 1 && <div className={styles.controls}><button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button><button type="button" onClick={() => move(1)} aria-label="Next image">→</button></div>}
      </div>
    </dialog>
  </section>;
}
