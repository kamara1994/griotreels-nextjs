import Image from "next/image";

const platforms = [
  ["TikTok", "https://tiktok.com/@GriotReels"],
  ["Facebook", "https://facebook.com/GriotReels"],
  ["YouTube", "https://youtube.com/@GriotReels"],
  ["Podcast", "#"],
];

export default function LogoCta() {
  return (
    <section className="section cta-section">
      <div className="section-inner fade-up">
        <Image
          src="/logo.png"
          alt="Griot Reels"
          width={190}
          height={190}
          className="logo-glow"
        />
        <h2 className="cta-title">GRIOT REELS</h2>
        <p className="cta-copy">
          Stories that inspire. Legacies that live. A new home for serialized African
          storytelling in the short-form era.
        </p>
        <div className="hero-actions" style={{ justifyContent: "center" }}>
          <a className="btn btn-primary" href="https://tiktok.com/@GriotReels">
            Follow the Series
          </a>
          <a className="btn btn-secondary" href="#demo">
            View Demo Again
          </a>
        </div>
        <div className="platform-row" aria-label="Griot Reels platforms">
          {platforms.map(([label, href]) => (
            <a className="platform-pill" href={href} key={label}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
