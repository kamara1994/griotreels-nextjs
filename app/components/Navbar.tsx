import Image from 'next/image';

const links = [
  ['Releases', '#releases'],
  ['Series', '#series'],
  ['Our Story', '#journey'],
];

export default function Navbar() {
  return <header className="site-header">
    <a href="/" className="brand" aria-label="Griot Reels home">
      <span className="brand-mark"><Image src="/logo.png" alt="" width={42} height={42} priority /></span>
      <span><strong>GRIOT REELS</strong><em>STORIES THAT STAY</em></span>
    </a>
    <nav className="site-nav" aria-label="Primary navigation">
      {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      <a className="watch-link" href="https://tiktok.com/@GriotReels">WATCH ON TIKTOK <span>↗</span></a>
    </nav>
  </header>;
}
