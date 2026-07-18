import Link from 'next/link';

export default function PressRoom() {
  return <section className="press-room" id="press"><div><p className="eyebrow">FOR PRESS & PARTNERS</p><h2>The Griot Reels<br />press room.</h2><p>Brand materials, a short introduction, and the current public catalogue in one clear place.</p></div><div className="press-actions"><a href="/logo.png" download>DOWNLOAD MARK ↗</a><a href="/og.png" download>DOWNLOAD PRESS IMAGE ↗</a><Link href="/releases">VIEW RELEASE CATALOGUE ↗</Link></div></section>;
}
