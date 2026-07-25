const steps = [
  ['01', 'A story finds its pulse', 'We begin with a human truth: family, faith, desire, memory, or the courage to start again.'],
  ['02', 'A world takes shape', 'Characters, places, music, and language work together to make each episode feel lived in.'],
  ['03', 'A moment reaches you', 'New stories are released for the conversations that continue long after the screen goes dark.'],
];

export default function ApiFlow() {
  return <section id="journey" className="journey">
    <div className="journey-intro fade-up"><p className="eyebrow">THE GRIOT TRADITION, REIMAGINED</p><h2>Stories carry us forward.</h2><p>Griot Reels turns the emotional power of oral storytelling into cinematic short-form series made for today&apos;s world.</p></div>
    <ol className="journey-steps">{steps.map(([number, title, description]) => <li className="fade-up" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
  </section>;
}
