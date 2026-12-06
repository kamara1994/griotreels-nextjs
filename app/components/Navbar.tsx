import Image from 'next/image';
import Link from 'next/link';
import StudioLink from './StudioLink';

const links = [
  ['Releases', '/releases'],
  ['Series', '/#series'],
  ['Makers', '/#makers'],
  ['Creators', '/creators'],
  ['Press', '/#press'],
];

export default function Navbar() {
  return <header className="site-header">
    <Link href="/" className="brand" aria-label="Griot Reels home">
      <span className="brand-mark"><Image src="/logo.png" alt="" width={42} height={42} priority /></span>
      <span><strong>GRIOT REELS</strong><em>STORIES THAT STAY</em></span>
    </Link>
    <nav className="site-nav" aria-label="Primary navigation">
      {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      <Link href="/group" className="group-link">Explore Griot</Link>
      <a className="watch-link" href="https://tiktok.com/@GriotReels">WATCH ON TIKTOK <span>↗</span></a>
      <StudioLink />
    </nav>
  </header>;
}
