import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link className="footer-brand" href="/">
          <Image src="/logo.png" alt="" width={36} height={36} style={{ borderRadius: "50%" }} />
          <span>GRIOT REELS</span>
        </Link>
        <div className="footer-links">
          <Link className="nav-link" href="/terms">
            Terms
          </Link>
          <Link className="nav-link" href="/privacy">
            Privacy
          </Link>
          <Link className="nav-link" href="/auth/callback">
            OAuth Callback
          </Link>
        </div>
        <div className="footer-meta">2026 Griot Reels. All rights reserved.</div>
      </div>
    </footer>
  );
}
