const disciplines = [
  ['THE WRITERS', 'Stories rooted in memory, tension, and the truths people carry quietly.'],
  ['THE DIRECTORS', 'Intimate visual worlds that give each character room to be fully seen.'],
  ['THE MUSICIANS', 'Original sound and rhythm that stay in the body after an episode ends.'],
  ['THE COMMUNITY', 'Viewers whose conversations keep every chapter alive beyond the screen.'],
];

export default function MakersCircle() {
  return <section id="makers" className="makers"><div className="makers-intro"><p className="eyebrow">THE MAKERS&apos; CIRCLE</p><h2>Made by people<br />who listen closely.</h2><p>Griot Reels brings writers, directors, musicians, and audiences into a shared practice of modern storytelling.</p><div className="makers-image"><img src="/makers-studio.png" alt="A filmmaker editing a story in a warm studio" /></div></div><div className="makers-grid">{disciplines.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>;
}
