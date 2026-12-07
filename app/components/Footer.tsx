import Image from 'next/image';
import Link from 'next/link';
import { divisions } from '../group/divisions';

export default function Footer() {
  return (
    <footer className="site-footer center-footer">
      <div className="footer-inner">
        <Link href="/" className="center-footer-brand">
          <Image src="/logo.png" alt="" width={42} height={42} />
          Griot Reels
        </Link>
        <nav aria-label="Footer navigation">
          {divisions.map(({ slug, name }) => (
            <Link key={slug} href={`/group/${slug}`}>{name}</Link>
          ))}
          <Link href="/visit">Venue tour</Link>
          <Link href="/whats-on">What’s on</Link>
          <Link href="/press">Press & partnerships</Link>
          <Link href="/reserve">Plan a visit</Link>
        </nav>
      </div>
      <div className="footer-inner center-footer-legal">
        <small>© 2026 Griot Reels</small>
        <nav aria-label="Legal">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
