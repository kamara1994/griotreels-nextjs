import { NextResponse } from 'next/server';
import { isExperience, reservationProvider } from '../../reserve/options';

function fail(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const siteOrigin = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  if (!origin || ![siteOrigin, 'https://www.griotreels.com', 'https://griotreels.com'].includes(origin)) {
    return fail('Invalid request origin.', 403);
  }

  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return fail('Unsupported request format.', 415);
  }
  if (Number(request.headers.get('content-length')) > 9000) return fail('Request too large.', 413);
  const raw = await request.text();
  if (raw.length > 9000) return fail('Request too large.', 413);

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
    if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error();
  } catch {
    return fail('Invalid reservation request.', 400);
  }

  const { experience, date, guests, name, email, notes } = data;
  if (!isExperience(experience) || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)
    || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date
    || date < new Date().toISOString().slice(0, 10) || typeof guests !== 'string'
    || !/^\d{1,4}$/.test(guests) || Number(guests) < 1 || Number(guests) > 1000
    || typeof name !== 'string' || !name.trim() || name.length > 100
    || typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || typeof notes !== 'string' || notes.length > 1000) {
    return fail('Check the date, party size, and contact details.', 400);
  }
  const provider = reservationProvider(experience);
  if (!provider) return fail('Interest registration for this experience is closed.', 503);
  try {
    const response = await fetch(provider, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ experience, date, guests: Number(guests), name: name.trim(), email, notes: notes.trim() }),
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error();
  } catch {
    return fail('Your request could not be sent. Please try again.', 502);
  }
  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
}
