// SERVER-ONLY — client コードからインポートしないこと。
// プロダクト名・説明文・価格は Stripe が唯一のデータソース。
// ローカルデータ（src/lib/data）はマーケティング文案（overview/steps/feature 等）のみを持つ。
// Stripe が取得できない・slug 未登録・価格欠如の場合は即エラー（ローカル値のフォールバックなし）。
import { error } from '@sveltejs/kit';
import { fetchStripeCatalog } from './stripe.js';

// slug → Stripe プロダクト の Map を返す。Stripe 不可到達時は 503。
export async function requireCatalog() {
	const catalog = await fetchStripeCatalog().catch(() => null);
	if (!catalog) error(503, 'Stripe のカタログを取得できません');
	return new Map(catalog.filter((p) => p.slug).map((p) => [p.slug, p]));
}

function formatJpy(amount) {
	return '¥' + Number(amount).toLocaleString('ja-JP');
}

const PERIOD_LABELS = { day: '/日', week: '/週', month: '/月', year: '/年' };

// slug 対応の Stripe プロダクトを返す。未登録なら 500。
export function stripeProduct(slug, bySlug) {
	const prod = bySlug.get(slug);
	if (!prod) error(500, `Stripe に slug "${slug}" のプロダクトがありません`);
	return prod;
}

// { name, description } を Stripe から
function stripeIdentity(prod) {
	return { name: prod.name, description: prod.description || '' };
}

// { name, price, period, amount } を Stripe の有効な JPY 価格から（月額を優先）
function stripePriceFields(prod) {
	const jpy = (prod.prices || []).filter((p) => p.currency === 'jpy' && p.amount != null);
	const price = jpy.find((p) => p.interval === 'month') ?? jpy[0];
	if (!price) error(500, `Stripe の "${prod.name}" に有効な JPY 価格がありません`);
	return {
		name: prod.name,
		price: formatJpy(price.amount),
		period: PERIOD_LABELS[price.interval] ?? '',
		amount: price.amount, // 生金額（パック割引の計算用）
	};
}

// ホームページカードへ Stripe の name・description を反映
export function mergeCard(card, bySlug) {
	return { ...card, ...stripeIdentity(stripeProduct(card.slug, bySlug)) };
}

// pricing.js の plan/pack（id = Stripe slug）へ Stripe の name・price・period を反映
export function mergePlan(plan, bySlug) {
	return { ...plan, ...stripePriceFields(stripeProduct(plan.id, bySlug)) };
}

// プロダクトページへ Stripe の name・description・価格を反映
// （長いマーケティング文案 overview/steps/useCases/cta はローカルに残す）
export function mergeProduct(product, bySlug) {
	const prod = stripeProduct(product.pricing.id, bySlug);
	return {
		...product,
		...stripeIdentity(prod),
		pricing: { ...product.pricing, ...stripePriceFields(prod) },
	};
}

// kSuiteパックの価格表示（プロダクトページの相互参照用）。pack が未登録なら 500。
export function packPrice(bySlug) {
	return stripePriceFields(stripeProduct('pack', bySlug));
}
