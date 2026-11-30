import { productCards, useCases } from '#lib/data/homepage.js';
import { plans, pack } from '#lib/data/pricing.js';
import { requireCatalog, mergeCard, mergePlan } from '#lib/catalog.js';

export async function load() {
	const bySlug = await requireCatalog();
	const mergedPlans = plans.map((p) => mergePlan(p, bySlug));
	const mergedPack = mergePlan(pack, bySlug);

	// パックの「個別購入より〜お得」（features index 2）を Stripe 価格から計算して置換
	const yen = (n) => '¥' + n.toLocaleString('ja-JP');
	const period = mergedPlans[0].period;
	const individualTotal = mergedPlans.reduce((sum, p) => sum + p.amount, 0);
	const savings = individualTotal - mergedPack.amount;
	const [allThree, productNames] = mergedPack.features;
	const packWithSavings = {
		...mergedPack,
		features: [
			allThree,
			productNames,
			`個別購入（${yen(individualTotal)}${period}）より${yen(savings)}${period}お得`,
		],
	};

	return {
		productCards: productCards.map((c) => mergeCard(c, bySlug)),
		useCases,
		plans: mergedPlans,
		pack: packWithSavings,
	};
}
