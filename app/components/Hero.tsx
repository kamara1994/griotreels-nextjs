export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-scrim" />
    <div className="hero-content">
      <p className="eyebrow">SERIALIZED STORIES FOR A GLOBAL AUDIENCE</p>
      <h1 id="hero-title">Griot Reels</h1>
      <p className="hero-statement">Stories of love, sacrifice, faith, and home, told one unforgettable episode at a time.</p>
      <div className="hero-actions">
        <a className="action-primary" href="#releases">EXPLORE RELEASES</a>
        <a className="action-secondary" href="#series">MEET THE SERIES</a>
      </div>
      <p className="hero-note">Original short-form cinema from Africa and its diaspora.</p>
    </div>
    <a className="hero-scroll" href="#releases" aria-label="Explore approved releases">SCROLL TO WATCH <span>↓</span></a>
  </section>;
}
