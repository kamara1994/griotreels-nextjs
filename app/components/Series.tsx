const series = [
  ['SACRIFICE', 'Family · Migration · Legacy', 'The choices we make for the people we love can become the stories that define us.'],
  ['BROKEN VOWS', 'Love · Betrayal · Secrets', 'When a promise starts to unravel, every person in the room has something to lose.'],
  ['ASHES TO GRACE', 'Faith · Redemption · Purpose', 'Stories about falling, rebuilding, and finding a way forward when everything feels lost.'],
];

export default function Series() {
  return <section id="series" className="series"><div className="section-heading"><div><p className="eyebrow">ORIGINAL SERIES</p><h2>Three worlds.<br />Countless turns.</h2></div><p>Each Griot Reels series is built for the moment you need one more chapter.</p></div><div className="series-grid">{series.map(([title, theme, description], index) => <article className="series-card" key={title}><span>0{index + 1}</span><p>{theme}</p><h3>{title}</h3><div /><p>{description}</p><a href="#releases">EXPLORE STORIES ↘</a></article>)}</div></section>;
}
