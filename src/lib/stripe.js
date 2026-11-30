// SERVER-ONLY — client コードからインポートしないこと。
// Stripe API からプロダクトカタログを取得する（STRIPE_SECRET_KEY が必要）。

const STRIPE_BASE = 'https://api.stripe.com/v1';
// Stripe が応答しない場合にページレンダリングを吊り下げないための上限。
const FETCH_TIMEOUT_MS = 5000;

/**
 * [{slug, name, description, images, prices:[{id,amount,currency,interval}]}] を返す。
 * キー未設定・API 不可到達の場合は null。
 */
export async function fetchStripeCatalog() {
	const key = process.env.STRIPE_SECRET_KEY;
	if (!key) return null;
	const headers = { Authorization: `Bearer ${key}` };
	const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
	const [prodRes, priceRes] = await Promise.all([
		fetch(`${STRIPE_BASE}/products?limit=100`, { headers, signal }),
		fetch(`${STRIPE_BASE}/prices?limit=100`, { headers, signal }),
	]);
	if (!prodRes.ok || !priceRes.ok) return null;
	const [prods, prices] = await Promise.all([prodRes.json(), priceRes.json()]);
	const byProduct = new Map();
	for (const price of prices.data) {
		if (!price.active) continue;
		if (!byProduct.has(price.product)) byProduct.set(price.product, []);
		byProduct.get(price.product).push({
			id: price.id,
			amount: price.unit_amount,
			currency: price.currency,
			interval: price.recurring ? price.recurring.interval : null,
		});
	}
	return prods.data
		.filter((p) => p.active)
		.map((p) => ({
			slug: p.metadata && p.metadata.slug ? p.metadata.slug : null,
			name: p.name,
			description: p.description || '',
			images: p.images || [],
			prices: byProduct.get(p.id) || [],
		}));
}
