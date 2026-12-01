import { error, json } from '@sveltejs/kit';
import { fetchStripeCatalog } from '#lib/stripe.js';
import { createCheckoutSession } from '#lib/stripe-checkout.js';

const VALID_SLUGS = ['kguide', 'ishi-kettei-kun', 'hosted-mcp', 'pack'];

export async function POST({ request, url }) {
	const body = await request.json().catch(() => null);
	const slugs = Array.isArray(body?.slugs) ? body.slugs : [];
	const wanted = [...new Set(slugs.filter((s) => VALID_SLUGS.includes(s)))];
	if (!wanted.length) error(400, 'カートが空です');
	// パックは全3プロダクトを含むため単体製品と併用しない
	if (wanted.includes('pack') && wanted.length > 1) error(400, 'パックは単体製品と併用できません');

	const catalog = await fetchStripeCatalog();
	if (!catalog) error(503, 'Stripe のカタログを取得できません');

	const lineItems = [];
	for (const slug of wanted) {
		const prod = catalog.find((p) => p.slug === slug);
		if (!prod) error(500, `Stripe に slug "${slug}" のプロダクトがありません`);
		const price =
			prod.prices.find((p) => p.currency === 'jpy' && p.interval === 'month') ??
			prod.prices.find((p) => p.currency === 'jpy');
		if (!price) error(500, `Stripe の "${prod.name}" に有効な JPY 価格がありません`);
		lineItems.push({ price: price.id });
	}

	const origin = url.origin;
	const result = await createCheckoutSession({
		lineItems,
		successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
		cancelUrl: `${origin}/?checkout=cancelled`,
		metadata: { slugs: wanted.join(',') },
	});
	if (result.error) error(502, `Stripe: ${result.error}`);
	return json({ url: result.url });
}
