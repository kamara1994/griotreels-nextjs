import Link from 'next/link';
import Image from 'next/image';
import { type PublicRelease } from '../lib/releases';

export default function LatestReleases({ releases }: { releases: PublicRelease[] }) {
  return <section id="releases" className="releases">
    <div className="section-heading fade-up"><div><p className="eyebrow">NOW SHOWING</p><h2>Watch what moves you.</h2></div><p>Every release is selected with care. Come back often for the next chapter.</p></div>
    {releases.length === 0 ? <div className="release-empty fade-up"><span>COMING SOON</span><p>The first Griot Reels stories are being prepared for release.</p><a href="https://tiktok.com/@GriotReels">FOLLOW THE JOURNEY <b>↗</b></a></div> : <><div className="release-grid">{releases.slice(0, 3).map((release) => <article key={release.slug} className="release-card fade-up">
      <Image src={release.thumbnailUrl} alt="" width={960} height={540} sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 28vw" className="release-image" />
      <div className="release-copy"><div className="release-series">{release.seriesTitle || 'GRIOT REELS ORIGINAL'}</div><h3>{release.title}</h3><p>{release.synopsis}</p><Link href={`/releases/${release.slug}`}>OPEN STORY <span>↗</span></Link></div>
    </article>)}</div><div className="section-link fade-up"><Link href="/releases">VIEW THE FULL CATALOGUE <span>↗</span></Link></div></>}
  </section>;
}
