import Image from 'next/image';
import Link from 'next/link';
import { divisions, type DivisionSlug } from '../group/divisions';
import StudioLink from './StudioLink';
import SiteDirectory from './SiteDirectory';

export default function Navbar({ division }: { division?: DivisionSlug }) {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Griot Reels home">
        <span className="brand-mark"><Image src="/logo.png" alt="" width={42} height={42} priority /></span>
        <span><strong>GRIOT REELS</strong><em>STORIES THAT STAY</em></span>
      </Link>
      <nav className="site-nav division-switcher" aria-label="Griot Reels businesses">
        {divisions.map(({ slug, name }) => (
          <Link key={slug} href={`/group/${slug}`} aria-current={slug === division ? 'true' : undefined}>{name}</Link>
        ))}
        <StudioLink />
      </nav>
      <div className="header-actions">
        <SiteDirectory />
        <Link href="/reserve" className="header-reserve">Reserve</Link>
      </div>
    </header>
  );
}
