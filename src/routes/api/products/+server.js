// GET /api/products — Stripe からプロダクトカタログ（name, description, images, prices）を返す。
// STRIPE_SECRET_KEY 未設定・Stripe 不可到達の場合は 503。
import { fetchStripeCatalog } from '#lib/stripe.js';

export async function GET() {
	const catalog = await fetchStripeCatalog().catch(() => null);
	if (!catalog) {
		return json({ error: 'stripe not configured or unreachable' }, 503);
	}
	return json({ source: 'stripe', products: catalog }, 200);
}

function json(body, status) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json; charset=utf-8' },
	});
}
