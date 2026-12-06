'use client';

import { useState, type FormEvent } from 'react';
import { isExperience, reservationOptions, type Experience } from './options';
import styles from '../home.module.css';

export default function ReservationForm({ experience, acceptingRequests }: {
  experience?: Experience;
  acceptingRequests: boolean;
}) {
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

  return <form className={styles.bookingForm} onSubmit={submit}>
    <label>Experience
      <select name="experience" defaultValue={experience ?? ''} required>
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
  </form>;
}
