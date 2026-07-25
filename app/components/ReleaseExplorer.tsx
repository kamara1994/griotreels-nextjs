'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import type { PublicRelease } from '../lib/releases';

export default function ReleaseExplorer({ releases, initialSeries = 'All stories' }: { releases: PublicRelease[]; initialSeries?: string }) {
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState(initialSeries);
  const seriesOptions = useMemo(
    () => ['All stories', ...Array.from(new Set(releases.map((release) => release.seriesTitle).filter(Boolean)))],
    [releases],
  );
  const visible = releases.filter((release) => {
    const haystack = `${release.title} ${release.seriesTitle} ${release.synopsis} ${(release.tags ?? []).join(' ')}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  const activeSeries = seriesOptions.includes(series) ? series : 'All stories';
  const filtered = visible.filter((release) => activeSeries === 'All stories' || release.seriesTitle === activeSeries);
  return <section className="catalogue-shell" aria-labelledby="catalogue-title">
    <div className="catalogue-heading"><div><p className="eyebrow">THE ARCHIVE</p><h1 id="catalogue-title">Find a story<br />to stay with.</h1></div><p>Browse every approved Griot Reels release. New chapters arrive here as they are ready to be seen.</p></div>
    <div className="catalogue-controls" aria-label="Filter releases">
      <label><span>SEARCH</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Title, theme, or feeling" /></label>
      <label><span>SERIES</span><select value={activeSeries} onChange={(event) => setSeries(event.target.value)}>{seriesOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
    </div>
    {releases.length === 0 ? <div className="catalogue-empty"><p>No releases have been published yet.</p><a href="https://tiktok.com/@GriotReels">FOLLOW GRIOT REELS ↗</a></div> : filtered.length === 0 ? <div className="catalogue-empty"><p>No stories match that search.</p><button onClick={() => { setQuery(''); setSeries('All stories'); }}>CLEAR FILTERS</button></div> : <div className="release-grid catalogue-grid">{filtered.map((release) => <article className="release-card" key={release.slug}><Image src={release.thumbnailUrl} alt="" width={960} height={540} sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 28vw" className="release-image" /><div className="release-copy"><div className="release-series">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</div><h2>{release.title}</h2><p>{release.synopsis}</p><div className="release-meta">{release.language && <span>{release.language}</span>}{release.durationSeconds && <span>{Math.ceil(release.durationSeconds / 60)} MIN</span>}</div><Link href={`/releases/${release.slug}`}>OPEN STORY ↗</Link></div></article>)}</div>}
  </section>;
}
