'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { isExperience, reservationOptions, type Experience } from './options';
import styles from '../home.module.css';

const previews: Record<Experience, { src: string; alt: string }> = {
  'private-dining': { src: '/flagship/private-dining.webp', alt: 'Private dining room' },
  cinema: { src: '/group/cinema.webp', alt: 'Cinema auditorium' },
  music: { src: '/group/music.webp', alt: 'Recording studio' },
  live: { src: '/group/live.webp', alt: 'Broadcast newsroom' },
  'sound-hall': { src: '/flagship/sound-hall.webp', alt: 'Concert stage and dance floor' },
  conference: { src: '/flagship/conference.webp', alt: 'Conference Hall' },
  presidential: { src: '/flagship/presidential.webp', alt: 'Presidential Suite' },
  vvip: { src: '/flagship/vvip.webp', alt: 'VVIP arrival and lounge' },
};

export default function ReservationForm({ experience, acceptingRequests }: {
  experience?: Experience;
  acceptingRequests: boolean;
}) {
  const [selected, setSelected] = useState<Experience | ''>(experience ?? '');
  const preview = selected ? previews[selected] : { src: '/flagship/center.webp', alt: 'Griot Reels Center exterior' };
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());
    if (!isExperience(values.experience)) return;

    if (!acceptingRequests) {
      const brief = [
        'Griot Reels Center · Booking brief',
        'Venue concept. No request has been sent.',
        '',
        reservationOptions[values.experience],
        `Preferred date: ${values.date}`,
        `Guests: ${values.guests}`,
        String(values.notes || ''),
      ].join('\n');
      const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain' }));
      const download = document.createElement('a');
      download.href = url;
      download.download = 'griot-reels-booking-brief.txt';
      download.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage('Your booking brief was prepared for download.');
      return;
    }

    setSending(true);
    setMessage('');
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        setMessage(result.error || 'Your request could not be sent. Please try again.');
        return;
      }
      setSubmitted(true);
      setMessage('Request received. A reservation is confirmed when the team contacts you.');
    } catch {
      setMessage('Your request could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return <div className={styles.reserveLayout}>
    <form className={styles.bookingForm} onSubmit={submit}>
      <label>Experience
        <select name="experience" value={selected} required onChange={(event) => {
          if (isExperience(event.target.value)) setSelected(event.target.value);
          setMessage('');
        }}>
          <option value="" disabled>Choose a space or service</option>
          {Object.entries(reservationOptions).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </label>
      <div className={styles.formRow}>
        <label>Preferred date<input name="date" type="date" required /></label>
        <label>Guests<input name="guests" type="number" min="1" max="1000" defaultValue="2" required /></label>
      </div>
      {acceptingRequests && <div className={styles.formRow}>
        <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" autoComplete="email" type="email" maxLength={254} required /></label>
      </div>}
      <label>Notes <textarea name="notes" rows={4} maxLength={1000} /></label>
      <button disabled={sending || submitted}>
        {sending ? 'Sending…' : acceptingRequests ? 'Send reservation request' : 'Download booking brief'}
      </button>
      <p role="status">{message}</p>
    </form>
    <figure className={styles.reserveImage}>
      <div>
        <Image src={preview.src} alt={`${preview.alt} concept rendering`} fill sizes="(max-width: 800px) 90vw, 43vw" />
      </div>
      <figcaption>{selected ? reservationOptions[selected] : 'Griot Reels Center'} · Concept rendering</figcaption>
    </figure>
  </div>;
}
