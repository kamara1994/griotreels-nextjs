import { NextResponse } from 'next/server';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && !['https://www.griotreels.com', 'https://griotreels.com'].includes(origin)) return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  if (Number(request.headers.get('content-length') ?? 0) > 2_000) return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
  const body = await request.json().catch(() => null) as { email?: unknown } | null;
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!emailPattern.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) return NextResponse.json({ error: 'The waitlist is not accepting submissions yet.' }, { status: 503 });
  try {
    const response = await fetch(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, source: 'griotreels.com', subscribedAt: new Date().toISOString() }), cache: 'no-store' });
    if (!response.ok) throw new Error('Provider rejected request');
  } catch {
    return NextResponse.json({ error: 'Please try again later.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
}
