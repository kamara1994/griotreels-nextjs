'use client';

import { FormEvent, useState } from 'react';

export default function Waitlist() {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get('company')) return;
    setSending(true); setMessage('');
    const response = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: form.get('email') }) });
    const body = await response.json().catch(() => ({}));
    setMessage(response.ok ? 'You are on the list.' : body.error ?? 'Please try again later.');
    setSending(false);
    if (response.ok) event.currentTarget.reset();
  }
  return <section className="waitlist"><div><p className="eyebrow">FIRST TO KNOW</p><h2>Keep the next<br />story close.</h2></div><form onSubmit={submit}><label htmlFor="waitlist-email">EMAIL ADDRESS</label><div><input id="waitlist-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /><button disabled={sending}>{sending ? 'JOINING...' : 'JOIN THE LIST'}</button></div><input className="honeypot" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" /><p aria-live="polite">{message || 'Only release news. No noise.'}</p></form></section>;
}
