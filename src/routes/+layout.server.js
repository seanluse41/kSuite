import { plans, pack } from '#lib/data/pricing.js';
import { fetchStripeCatalog } from '#lib/stripe.js';
import { mergePlan } from '#lib/catalog.js';

// カート UI 用カタログ（Stripe から）。
// 敢えて厳密にしない（requireCatalog は使わない）: カートは付随 UI なので、
// Stripe が壊れていても /checkout/success などは表示し続ける。
export async function load() {
	const catalogData = await fetchStripeCatalog().catch(() => null);
	const bySlug = new Map((catalogData || []).filter((p) => p.slug).map((p) => [p.slug, p]));
	const safeMerge = (p) => {
		try {
			return mergePlan(p, bySlug);
		} catch {
			return null;
		}
	};
	const catalog = [safeMerge(pack), ...plans.map(safeMerge)].filter(Boolean);
	return { catalog };
}
