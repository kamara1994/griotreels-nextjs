import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#demo", label: "Demo" },
  { href: "#series", label: "Series" },
  { href: "#flow", label: "API Flow" },
  { href: "#privacy", label: "Data Use" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link className="brand" href="/" aria-label="Griot Reels home">
          <span className="brand-mark">
            <Image src="/logo.png" alt="" width={50} height={50} priority />
          </span>
          <span>
            <span className="brand-title">GRIOT REELS</span>
            <span className="brand-subtitle">Creator studio and posting demo</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <Link className="nav-link" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <a className="nav-link nav-follow" href="https://tiktok.com/@GriotReels">
            Follow
          </a>
        </nav>
      </div>
    </header>
  );
}
