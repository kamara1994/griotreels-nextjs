'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import styles from '../home.module.css';

const views = {
  front: {
    src: '/flagship/center.webp',
    title: 'Front view',
    alt: 'Full front elevation of Griot Reels Center, with the cinema and Sound Hall on the left and Kitchen on the right',
    width: 1774,
    height: 887,
  },
  rear: {
    src: '/flagship/rear-terrace.webp',
    title: 'Rear view',
    alt: 'Rear of Griot Reels Center with a raised pool and spa on the left, an outdoor kitchen under a pergola on the right, and a sunken fire lounge in front',
    width: 1600,
    height: 900,
  },
} as const;

type View = keyof typeof views;

export default function ArchitectureViews() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<View>('front');
  const [expanded, setExpanded] = useState(false);

  function open(view: View) {
    setCurrent(view);
    setExpanded(true);
    dialog.current?.showModal();
  }

  return (
    <section className={styles.architecture} aria-label="Flagship architecture">
      <figure id="front-view" className={styles.front}>
        <Image {...views.front} title={undefined} sizes="100vw" preload />
        <figcaption className={styles.viewCaption}>
          <span>Front view</span>
          <div className={styles.viewControls}>
            <button type="button" onClick={() => open('front')}>Enlarge front view</button>
          </div>
        </figcaption>
      </figure>
      <figure id="rear-view" className={styles.rear}>
        <Image {...views.rear} title={undefined} sizes="100vw" />
        <figcaption>
          <div>
            <p className={styles.viewLabel}>Rear view</p>
            <h2>Pool and terraces</h2>
          </div>
          <p>A raised pool and spa, a covered outdoor kitchen, and a sunken fire lounge. The private arrival is tucked along the side.</p>
          <button className={styles.viewButton} type="button" onClick={() => open('rear')}>Enlarge rear view</button>
        </figcaption>
      </figure>
      <dialog ref={dialog} className={styles.viewDialog} aria-labelledby="architecture-dialog-title" onClose={() => setExpanded(false)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') setCurrent('front');
          if (event.key === 'ArrowRight') setCurrent('rear');
        }}>
        <div className={styles.dialogBar}>
          <h2 id="architecture-dialog-title">{views[current].title}</h2>
          <div className={styles.viewControls}>
            <button type="button" onClick={() => setCurrent('front')} aria-pressed={current === 'front'}>Front</button>
            <button type="button" onClick={() => setCurrent('rear')} aria-pressed={current === 'rear'}>Rear</button>
            <button type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
        </div>
        {expanded && <Image {...views[current]} title={undefined} sizes="100vw" />}
      </dialog>
    </section>
  );
}
