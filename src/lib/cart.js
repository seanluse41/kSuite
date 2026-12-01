import { writable } from 'svelte/store';

// カート状態（選択したプランの slug 配列）。localStorage に永続化。
const STORAGE_KEY = 'ksuite_cart';
const SLUGS = ['kguide', 'ishi-kettei-kun', 'hosted-mcp', 'pack'];

function safeLoad() {
	if (typeof localStorage === 'undefined') return [];
	try {
		const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
		return Array.isArray(raw) ? raw.filter((s) => SLUGS.includes(s)) : [];
	} catch {
		return [];
	}
}

function persist(items) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
	} catch {
		// プライバシーモード等で保存不可でも動作は続ける
	}
	return items;
}

function createCart() {
	const { subscribe, update, set } = writable(safeLoad());
	return {
		subscribe,
		// パックは全3プロダクトを含むため単体製品と排他：どちらか一方を追加すると他方をクリア
		toggle(slug) {
			update((items) => {
				if (items.includes(slug)) return persist(items.filter((s) => s !== slug));
				const base = slug === 'pack' ? [] : items.includes('pack') ? [] : items;
				return persist([...base, slug]);
			});
		},
		remove(slug) {
			update((items) => persist(items.filter((s) => s !== slug)));
		},
		clear() {
			set(persist([]));
		},
	};
}

export const cart = createCart();

// カートドロワーの開閉状態（「カートの表示」ボタンから開く用）
export const cartOpen = writable(false);
