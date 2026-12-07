'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { originals } from '../lib/experiences';
import { isExperience, reservationOptions, type Experience } from './options';
import styles from '../home.module.css';

const previews: Record<Experience, string> = {
  'dinner-film': '/flagship/arrival.webp', 'private-dining': '/flagship/private-dining.webp',
  cinema: '/group/cinema.webp', music: '/group/music.webp', artist: '/group/music.webp', live: '/group/live.webp',
  'sound-hall': '/flagship/sound-hall.webp', conference: '/flagship/conference.webp',
  presidential: '/flagship/presidential.webp', vvip: '/flagship/vvip.webp',
};

const dishes = ['Chargrilled chicken & jollof', 'Cassava leaf stew', 'Groundnut stew'];
const flavors = ['Mango', 'Coconut', 'Soursop'];

export default function ReservationForm({ experience, openExperiences }: { experience?: Experience; openExperiences: Experience[] }) {
  const [selected, setSelected] = useState<Experience | ''>(experience ?? '');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const accepting = Boolean(selected && openExperiences.includes(selected));
  const dinner = selected === 'dinner-film';
  const preview = selected ? previews[selected] : '/flagship/center.webp';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || '');
    if (!isExperience(selected)) return;
    const itinerary = dinner ? [
      `Dinner preference: ${value('dinnerTime')}`, `Main: ${value('dish')}`,
      `Dessert: ${value('dessert')}`, `Series of interest after dinner: ${value('film')}`,
    ] : [];
    const notes = [...itinerary, value('notes')].filter(Boolean).join('\n');
    const download = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'save';
    if (download || !accepting) {
      const content = ['Griot Reels Center', reservationOptions[selected], 'Personal itinerary · Venue in development',
        `Preferred date: ${value('date')}`, `Guests: ${value('guests')}`, notes, 'No seats or tables have been reserved.'].join('\n');
      const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'griot-reels-itinerary.txt'; link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage('Your itinerary is ready to keep.'); return;
    }
    for (const fieldName of ['name', 'email']) {
      const field = form.elements.namedItem(fieldName) as HTMLInputElement;
      if (!field.value.trim()) {
        field.setCustomValidity('Enter your ' + fieldName + ' to register interest.');
        field.reportValidity();
        field.setCustomValidity('');
        return;
      }
    }
    setMessage(''); setSending(true);
    try {
      const response = await fetch('/api/reservations', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ experience: selected, date: value('date'), guests: value('guests'), name: value('name'), email: value('email'), notes }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Please try again.');
      setSubmitted(true); setMessage('Your interest was received. The team can follow up by email.');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Your enquiry could not be sent.');
    } finally { setSending(false); }
  }

  return <div className={styles.reserveLayout}>
    <form className={styles.bookingForm} onSubmit={submit} onChange={() => { setSubmitted(false); setMessage(''); }}>
      <label>Experience<select aria-label="Experience" name="experience" value={selected} required onChange={event => {
        if (isExperience(event.target.value)) setSelected(event.target.value);
      }}><option value="" disabled>Choose your experience</option>
        {Object.entries(reservationOptions).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <div className={styles.formRow}><label>Preferred date<input name="date" type="date" required /></label>
        <label>Guests<input name="guests" type="number" min="1" max="1000" defaultValue="2" required /></label></div>
      {dinner && <><div className={styles.formRow}><label>Dinner preference<input type="time" name="dinnerTime" defaultValue="18:00" required /></label>
        <label>Main course<select name="dish">{dishes.map(x => <option key={x}>{x}</option>)}</select></label></div>
        <div className={styles.formRow}><label>Ice cream<select name="dessert"><option>Skip dessert</option>{flavors.map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Series after dinner<select name="film">{originals.map(x => <option key={x.slug}>{x.title}</option>)}</select></label></div>
        <p className={styles.formNote}>These are menu and screening preferences for your plan. Public showtimes have yet to be announced.</p></>}
      <label>{selected === 'artist' ? 'Tell us about your music' : 'Notes'}<textarea name="notes" rows={3} maxLength={dinner ? 730 : 1000} /></label>
      {accepting && <><div className={styles.formRow}><label>Name<input name="name" autoComplete="name" maxLength={100} /></label>
        <label>Email<input name="email" autoComplete="email" type="email" maxLength={254} /></label></div>
        <button value="send" disabled={sending || submitted}>{sending ? 'Sending…' : 'Register interest'}</button></>}
      {selected && !accepting && <p className={styles.formNote}>Enquiries for this experience are closed. You can still save the plan for yourself.</p>}
      <button value="save" disabled={sending}>Save my itinerary</button><p role="status">{message}</p>
    </form>
    <figure className={styles.reserveImage}><div><Image src={preview} alt={`Concept of ${selected ? reservationOptions[selected] : 'Griot Reels Center'}`} fill sizes="(max-width: 800px) 90vw, 43vw" /></div>
    {selected && <figcaption>{reservationOptions[selected]}</figcaption>}</figure>
  </div>;
}
