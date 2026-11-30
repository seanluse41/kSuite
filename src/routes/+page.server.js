import { productCards, useCases } from '#lib/data/homepage.js';
import { plans, pack } from '#lib/data/pricing.js';
import { requireCatalog, mergeCard, mergePlan } from '#lib/catalog.js';

export async function load() {
	const bySlug = await requireCatalog();
	return {
		productCards: productCards.map((c) => mergeCard(c, bySlug)),
		useCases,
		plans: plans.map((p) => mergePlan(p, bySlug)),
		pack: mergePlan(pack, bySlug),
	};
}
