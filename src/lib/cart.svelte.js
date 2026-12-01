import { createContext } from 'svelte';

// カート状態（選択したプランの slug 配列）。localStorage に永続化。
// Svelte 5 ランズ版：Cart クラス + createContext。ルートレイアウトで new Cart() を setCart する。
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

export class Cart {
	// カート内の slug 配列（SSR と初期描画を揃えるため、hydrate() で読み込む）
	slugs = $state([]);
	// カートドロワーの開閉状態（「カートの表示」ボタンから開く用）
	open = $state(false);
	_hydrated = $state(false);

	get count() {
		return this.slugs.length;
	}

	has(slug) {
		return this.slugs.includes(slug);
	}

	// localStorage の復元はマウント後1回のみ（SSR 段階では読めない）
	hydrate() {
		if (this._hydrated) return;
		this._hydrated = true;
		this.slugs = safeLoad();
	}

	// パックは全3プロダクトを含むため単体製品と排他：どちらか一方を追加すると他方をクリア
	toggle(slug) {
		if (this.has(slug)) {
			this.slugs = persist(this.slugs.filter((s) => s !== slug));
			return;
		}
		const base = slug === 'pack' ? [] : this.has('pack') ? [] : this.slugs;
		this.slugs = persist([...base, slug]);
	}

	remove(slug) {
		this.slugs = persist(this.slugs.filter((s) => s !== slug));
	}

	clear() {
		this.slugs = persist([]);
	}
}

export const [getCart, setCart] = createContext();
