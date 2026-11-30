// SERVER-ONLY — client コードからインポートしないこと。
// Stripe のデータ（プロダクト名・価格）を src/lib/data のローカルコンテンツにマージする。
// Stripe が利用できない場合（キー未設定・APIエラー）はローカル値のままフォールバックする。
import { fetchStripeCatalog } from './stripe.js';

export async function getCatalog() {
	const stripe = await fetchStripeCatalog().catch(() => null);
	const bySlug = new Map();
	for (const p of stripe || []) if (p.slug) bySlug.set(p.slug, p);
	return { stripe: stripe || [], bySlug };
}

function formatJpy(amount) {
	return '¥' + Number(amount).toLocaleString('ja-JP');
}

// Stripe プロダクトから最初の月額 JPY 価格を取り出す
export function stripeMonthlyPrice(product) {
	const price = (product?.prices || []).find((p) => p.currency === 'jpy' && p.interval === 'month');
	return price || null;
}

// pricing.js の plan/pack へ Stripe 価格を反映
export function mergePlan(plan, bySlug) {
	const price = stripeMonthlyPrice(bySlug.get(plan.id));
	if (!price) return plan;
	return { ...plan, price: formatJpy(price.amount), period: '/月' };
}

// ホームページカードへ Stripe の基本情報（name, description）を反映
export function mergeCard(card, bySlug) {
	const prod = bySlug.get(card.slug);
	if (!prod) return card;
	return { ...card, name: prod.name, description: prod.description || card.description };
}

// プロダクトページへ Stripe の name・価格を反映（長いマーケティング文案はローカルに残す）
export function mergeProduct(product, bySlug) {
	const prod = bySlug.get(product.pricing?.id);
	if (!prod) return product;
	return {
		...product,
		name: prod.name,
		pricing: mergePlan(product.pricing, bySlug),
	};
}
