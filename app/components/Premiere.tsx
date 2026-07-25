'use client';

import { useEffect, useState } from 'react';

function getTimeLeft(date: string) {
  const remaining = Math.max(0, new Date(date).getTime() - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
  };
}

export default function Premiere() {
  const title = process.env.NEXT_PUBLIC_PREMIERE_TITLE;
  const date = process.env.NEXT_PUBLIC_PREMIERE_DATE;
  const trailerUrl = process.env.NEXT_PUBLIC_PREMIERE_TRAILER_URL;
  const [timeLeft, setTimeLeft] = useState(() => date ? getTimeLeft(date) : null);

  useEffect(() => {
    if (!date) return;
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft(date)), 60_000);
    return () => window.clearInterval(timer);
  }, [date]);

  if (!title || !date || !trailerUrl || !timeLeft) {
    return <section className="premiere premiere-standby" aria-label="Premiere schedule">
      <div><p className="eyebrow">PREMIERE WINDOW</p><h2>First public releases are being staged.</h2><p>The countdown appears here as soon as the approved premiere date and trailer are connected.</p></div>
      <a href="#releases">VIEW RELEASE HUB</a>
    </section>;
  }
  return <section className="premiere" aria-label="Upcoming premiere"><div><p className="eyebrow">NEXT PREMIERE</p><h2>{title}</h2><p>Set a reminder for the next Griot Reels story.</p></div><div className="countdown" aria-label="Time until premiere"><div><strong>{timeLeft.days}</strong><span>DAYS</span></div><div><strong>{timeLeft.hours}</strong><span>HOURS</span></div><div><strong>{timeLeft.minutes}</strong><span>MINUTES</span></div></div><a href={trailerUrl} target="_blank" rel="noreferrer">WATCH TRAILER ↗</a></section>;
}
