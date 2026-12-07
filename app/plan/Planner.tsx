'use client';

import { useState, type FormEvent } from 'react';
import { reservationOptions } from '../reserve/options';
import styles from '../premium.module.css';

const tracks = {
  event: { label: 'Host an event', prompt: 'Outline the occasion, audience, and the format you have in mind.' },
  artist: { label: 'Artist or studio project', prompt: 'Describe your work, the service you need, and include an optional public portfolio link.' },
  sponsor: { label: 'Sponsor a program', prompt: 'Describe the audience you want to reach and the kind of collaboration you are considering.' },
  venue: { label: 'Partner venue', prompt: 'Describe the space, city, capacity, and the type of program you would like to help host.' },
  franchise: { label: 'Franchise interest', prompt: 'Describe your market and the Griot business you are interested in operating.' },
} as const;

type Track = keyof typeof tracks;
const services = ['Catering', 'Stage and sound', 'Livestream production', 'Hosted private arrival'];

export default function Planner({ initial }: { initial: Track }) {
  const [track, setTrack] = useState(initial);
  const [feedback, setFeedback] = useState('');

  function download(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const lines = [
      'Griot Reels · Planning brief', tracks[track].label, 'This brief was prepared locally. No request has been submitted.',
      '', `Project: ${values.get('project')}`,
      values.get('city') ? `City or market: ${values.get('city')}` : '',
      values.get('date') ? `Preferred date: ${values.get('date')}` : '',
      values.get('guests') ? `Expected guests: ${values.get('guests')}` : '',
      ...values.getAll('spaces').map((space) => `Space: ${space}`),
      ...values.getAll('services').map((service) => `Service: ${service}`),
      '', `Project details: ${values.get('notes')}`,
    ];
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `griot-reels-${track}-brief.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('Your brief is ready to download.');
  }

  return <form className={styles.form} onSubmit={download}>
    <label>What are you planning?
      <select value={track} onChange={(event) => { setTrack(event.target.value as Track); setFeedback(''); }}>
        {Object.entries(tracks).map(([value, item]) => <option key={value} value={value}>{item.label}</option>)}
      </select>
    </label>
    <div className={styles.fields}>
      <label>Project or event name<input name="project" maxLength={100} required /></label>
      <label>City or market <span className={styles.note}>(optional)</span><input name="city" maxLength={100} /></label>
      {track === 'event' && <>
        <label>Preferred date<input type="date" name="date" /></label>
        <label>Expected guests<input type="number" name="guests" min="1" max="1000" /></label>
      </>}
    </div>
    {track === 'event' && <div className={styles.fields}>
      <fieldset><legend>Spaces to consider</legend>
        {Object.entries(reservationOptions).map(([value, label]) => <label className={styles.check} key={value}><input type="checkbox" name="spaces" value={label} />{label}</label>)}
      </fieldset>
      <fieldset><legend>Services to include</legend>
        {services.map((service) => <label className={styles.check} key={service}><input type="checkbox" name="services" value={service} />{service}</label>)}
      </fieldset>
    </div>}
    <label>Project details<textarea name="notes" rows={5} maxLength={1800} placeholder={tracks[track].prompt} required /></label>
    <button type="submit" className={styles.primary}>Download planning brief</button>
    <p role="status" className={styles.note}>{feedback}</p>
  </form>;
}
