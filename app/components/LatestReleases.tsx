import Link from 'next/link';
import Image from 'next/image';
import { type PublicRelease } from '../lib/releases';

export default function LatestReleases({ releases }: { releases: PublicRelease[] }) {
  return <section id="releases" className="releases">
    <div className="section-heading fade-up"><div><p className="eyebrow">PUBLIC RELEASE CATALOG</p><h2>Latest Releases</h2></div><p>Every release is selected with care. The approved catalogue appears here as soon as it is connected.</p></div>
    {releases.length === 0 ? <div className="release-empty fade-up"><span>CATALOG STANDBY</span><p>The upgraded release hub is live. Approved stories will populate this section from the public Griot Reels catalogue.</p><Link href="/releases">OPEN RELEASE HUB <b>↗</b></Link></div> : <><div className="release-grid">{releases.slice(0, 3).map((release) => <article key={release.slug} className="release-card fade-up">
      <Image src={release.thumbnailUrl} alt="" width={960} height={540} sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 28vw" className="release-image" />
      <div className="release-copy"><div className="release-series">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</div><h3>{release.title}</h3><p>{release.synopsis}</p><Link href={`/releases/${release.slug}`}>OPEN STORY <span>↗</span></Link></div>
    </article>)}</div><div className="section-link fade-up"><Link href="/releases">VIEW THE FULL CATALOGUE <span>↗</span></Link></div></>}
  </section>;
}
