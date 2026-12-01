// SERVER-ONLY — client コードからインポートしないこと。
// Stripe Checkout Session（サブスクリプション）の作成・取得。
const STRIPE_BASE = 'https://api.stripe.com/v1';
const FETCH_TIMEOUT_MS = 10000;

function authHeaders() {
	return { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` };
}

/**
 * サブスクリプション Checkout Session を作成する。
 * lineItems: [{ price: 'price_...' }]
 * 成功: { url, sessionId } / 失敗: { error }
 */
export async function createCheckoutSession({ lineItems, successUrl, cancelUrl, metadata }) {
	const key = process.env.STRIPE_SECRET_KEY;
	if (!key) return { error: 'unconfigured' };
	const body = new URLSearchParams({
		mode: 'subscription',
		success_url: successUrl,
		cancel_url: cancelUrl,
	});
	lineItems.forEach((li, i) => {
		body.append(`line_items[${i}][price]`, li.price);
		body.append(`line_items[${i}][quantity]`, li.quantity ?? 1);
	});
	if (metadata) {
		for (const [k, v] of Object.entries(metadata)) body.append(`metadata[${k}]`, v);
	}
	try {
		const res = await fetch(`${STRIPE_BASE}/checkout/sessions`, {
			method: 'POST',
			headers: { ...authHeaders(), 'Content-Type': 'application/x-www-form-urlencoded' },
			body,
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});
		const data = await res.json().catch(() => ({}));
		if (!res.ok) return { error: data.error?.message || `HTTP ${res.status}` };
		return { url: data.url, sessionId: data.id };
	} catch {
		return { error: 'timeout' };
	}
}

/**
 * Checkout Session を取得（成功ページ表示用）。取得不能なら null。
 */
export async function getCheckoutSession(sessionId) {
	const key = process.env.STRIPE_SECRET_KEY;
	if (!key || !sessionId) return null;
	try {
		const res = await fetch(`${STRIPE_BASE}/checkout/sessions/${encodeURIComponent(sessionId)}`, {
			headers: authHeaders(),
			signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
		});
		if (!res.ok) return null;
		return await res.json();
	} catch {
		return null;
	}
}
