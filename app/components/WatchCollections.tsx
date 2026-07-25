import Link from 'next/link';
import Image from 'next/image';
import type { PublicRelease } from '../lib/releases';

export default function WatchCollections({ releases }: { releases: PublicRelease[] }) {
  const collections = Array.from(new Set(releases.map((release) => release.seriesTitle).filter(Boolean))).slice(0, 3);
  if (collections.length === 0) return <section className="collections"><div className="section-heading"><div><p className="eyebrow">WATCH COLLECTIONS</p><h2>Stories grouped<br />by world.</h2></div><p>Series collections will appear here once the first approved releases are published into the public catalogue.</p></div></section>;
  return <section className="collections"><div className="section-heading"><div><p className="eyebrow">THE SCREENING ROOM</p><h2>Choose a world<br />to enter.</h2></div><p>Follow a series from its first turn to its latest chapter.</p></div><div className="collection-grid">{collections.map((title, index) => { const release = releases.find((item) => item.seriesTitle === title); return <Link className="collection" href={`/releases?series=${encodeURIComponent(title)}`} key={title}><Image src={release!.thumbnailUrl} alt="" fill sizes="(max-width: 600px) 88vw, (max-width: 900px) 43vw, 28vw" /><div /><span>COLLECTION 0{index + 1}</span><h3>{title}</h3><p>{releases.filter((item) => item.seriesTitle === title).length} RELEASES</p></Link>; })}</div></section>;
}
