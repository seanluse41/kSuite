import { json } from '@sveltejs/kit';
import crypto from 'node:crypto';

const TOLERANCE_SECONDS = 300;

// Verify the `stripe-signature` header: HMAC-SHA256 over `${t}.${rawBody}`.
// Header format: `t=<timestamp>,v1=<hex signature>` (other vN schemes may coexist).
function verifySignature(rawBody, header, secret) {
  const fields = {};
  for (const part of header.split(',')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    fields[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }

  const timestamp = Number(fields.t);
  if (!fields.t || !Number.isFinite(timestamp)) return false;
  if (Math.abs(Date.now() / 1000 - timestamp) > TOLERANCE_SECONDS) return false;

  const expected = crypto.createHmac('sha256', secret).update(`${fields.t}.${rawBody}`).digest('hex');
  for (const [key, sig] of Object.entries(fields)) {
    if (!key.startsWith('v') || sig.length !== expected.length) continue;
    if (crypto.timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'))) {
      return true;
    }
  }
  return false;
}

export async function POST({ request }) {
  const secret = process.env.STRIPE_SIGNING_SECRET;
  if (!secret) {
    return json({ error: 'STRIPE_SIGNING_SECRET not configured' }, { status: 503 });
  }

  const header = request.headers.get('stripe-signature');
  if (!header) {
    return json({ error: 'missing stripe-signature header' }, { status: 400 });
  }

  const rawBody = await request.text();
  if (!verifySignature(rawBody, header, secret)) {
    return json({ error: 'invalid signature' }, { status: 400 });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return json({ error: 'invalid JSON body' }, { status: 400 });
  }

  // For now: log the event to the console (visible in Netlify deploy logs).
  console.log(`[stripe-webhook] received ${event.type} (${event.id})`);
  console.log(`[stripe-webhook] payload: ${JSON.stringify(event)}`);

  return json({ received: true });
}

export function GET() {
  return json({ error: 'POST only' }, { status: 405 });
}
