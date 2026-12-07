'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { programConcepts } from '../lib/experiences';
import type { PublicRelease } from '../lib/releases';
import styles from '../premium.module.css';

type ProgramRelease = Pick<PublicRelease, 'slug' | 'title' | 'seriesTitle' | 'publishedAt' | 'thumbnailUrl'>;
const categories = ['All', 'Published releases', 'In development'] as const;
const dates = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });

export default function Program({ releases }: { releases: ProgramRelease[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  return <section className={styles.section} aria-label="Programming">
    <div className={styles.controls} aria-label="Filter programming" role="group">
      {categories.map((item) => <button key={item} type="button" aria-pressed={item === category}
        onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    {category !== 'In development' && <section className={styles.programBlock}>
      <h2>Published releases</h2>
      {releases.length ? <div className={styles.cardGrid}>
        {releases.map((release) => <article className={styles.card} key={release.slug}>
          <Image src={release.thumbnailUrl} alt="" width={960} height={540} sizes="(max-width: 680px) 90vw, 42vw" />
          <div><h3>{release.title}</h3>
            <p>{release.seriesTitle && <>{release.seriesTitle} · </>}<time dateTime={release.publishedAt}>{dates.format(new Date(release.publishedAt))}</time></p>
            <Link href={`/releases/${encodeURIComponent(release.slug)}`}>Open release</Link></div>
        </article>)}
      </div> : <p className={styles.note}>No public releases are listed yet. <Link href="/originals">Explore the original series lineup.</Link></p>}
    </section>}
    {category !== 'Published releases' && <section className={styles.programBlock}>
      <h2>In development</h2>
      <div className={styles.cardGrid}>
        {programConcepts.map((program) => <article className={styles.card} key={program.title}>
          <Image src={program.image} alt="" width={960} height={540} sizes="(max-width: 680px) 90vw, 42vw" />
          <div><p className={styles.label}>{program.group}</p><h3>{program.title}</h3>
            <p>{program.description}</p><Link href={program.link}>{program.action}</Link></div>
        </article>)}
      </div>
    </section>}
  </section>;
}
