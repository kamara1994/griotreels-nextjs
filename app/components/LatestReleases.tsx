import Link from 'next/link';
import { type PublicRelease } from '../lib/releases';

export default function LatestReleases({ releases }: { releases: PublicRelease[] }) {
  return <section id="releases" style={{ padding: '104px 6%', borderTop: '1px solid rgba(212,168,83,0.09)' }}>
    <div className="fade-up" style={{ maxWidth: 720, marginBottom: 42 }}>
      <div style={{ color: '#d4a853', fontFamily: "'Courier Prime', monospace", fontSize: 10, letterSpacing: 4, marginBottom: 16 }}>APPROVED RELEASES</div>
      <h2 style={{ color: '#f5e6c8', fontFamily: "'Cinzel Decorative', serif", fontSize: 'clamp(30px,4vw,52px)', margin: 0 }}>Watch the latest stories</h2>
      <p style={{ color: '#94a3b8', fontSize: 17, lineHeight: 1.8, marginTop: 20 }}>Only completed and approved Griot Reels releases appear here.</p>
    </div>
    {releases.length === 0 ? <div className="fade-up" style={{ border: '1px solid rgba(212,168,83,0.18)', padding: 28, color: '#94a3b8', maxWidth: 760 }}>New stories are being prepared. Check back soon.</div> : <div className="release-grid">{releases.slice(0, 6).map((release) => <article key={release.slug} className="release-card fade-up">
      <img src={release.thumbnailUrl} alt="" className="release-image" />
      <div className="release-copy"><div className="release-series">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</div><h3>{release.title}</h3><p>{release.synopsis}</p><Link href={`/releases/${release.slug}`}>WATCH STORY</Link></div>
    </article>)}</div>}
  </section>;
}
