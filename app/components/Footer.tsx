import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner" style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <Image src="/logo.png" alt="Griot Reels" width={36} height={36} style={{ borderRadius:"50%", border:"1px solid rgba(212,168,83,0.3)" }} />
          <span style={{ fontFamily:"'Cinzel', serif", fontSize:14, letterSpacing:5, fontWeight:700, color:"#c99a4d" }}>
            GRIOT REELS
          </span>
        </div>
        <div style={{ display:"flex", gap:28 }}>
          <Link href="/group" className="nav-link">Explore Griot</Link>
          <a href="/terms" className="nav-link">Terms</a>
          <a href="/privacy" className="nav-link">Privacy</a>
        </div>
        <div className="copyright">
          2026 GRIOT REELS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
