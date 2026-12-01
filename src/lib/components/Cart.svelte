<script>
	import { onMount } from 'svelte';
	import { ShoppingCart, X } from 'lucide-svelte';
	import { getCart } from '#lib/cart.svelte';

	// catalog = [{ id, name, price, period, amount }] — Stripe 由来の表示データ
	let { catalog = [] } = $props();

	const cart = getCart();

	// SSR 段階では localStorage が読めないため、マウント後にのみ表示
	let mounted = $state(false);
	let loading = $state(false);
	let errorMsg = $state('');
	onMount(() => (mounted = true));

	const items = $derived(
		cart.slugs
			.map((id) => {
				const c = catalog.find((c) => c.id === id);
				return c ? { id, name: c.name, period: c.period, amount: c.amount } : null;
			})
			.filter(Boolean)
	);
	const total = $derived(items.reduce((s, i) => s + i.amount, 0));
	const yen = (n) => '¥' + n.toLocaleString('ja-JP');

	async function checkout() {
		loading = true;
		errorMsg = '';
		try {
			const res = await fetch('/api/checkout', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ slugs: cart.slugs }),
			});
			const data = await res.json().catch(() => ({}));
			if (data.url) {
				window.location.href = data.url;
				return;
			}
			errorMsg = data.message || 'チェックアウトを開始できませんでした。もう一度お試しください。';
			loading = false;
		} catch {
			errorMsg = 'ネットワークエラーが発生しました。もう一度お試しください。';
			loading = false;
		}
	}
</script>

{#if mounted}
	<button
		type="button"
		class="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-600/30 transition hover:bg-teal-700"
		aria-label="カートをひらく"
		onclick={() => (cart.open = true)}
	>
		<ShoppingCart class="h-6 w-6" stroke-width="1.5" />
		{#if cart.slugs.length > 0}
			<span
				class="absolute -top-1 -right-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-slate-900 px-1.5 text-xs font-bold"
			>
				{cart.slugs.length}
			</span>
		{/if}
	</button>

	{#if cart.open}
		<div class="fixed inset-0 z-50">
			<div class="absolute inset-0 bg-slate-900/40" onclick={() => (cart.open = false)}></div>
			<aside
				class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
				role="dialog"
				aria-label="カート"
			>
				<header class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
					<h2 class="text-lg font-bold text-slate-900">カート</h2>
					<button
						type="button"
						class="text-slate-400 transition hover:text-slate-600"
						aria-label="閉じる"
						onclick={() => (cart.open = false)}
					>
						<X class="h-5 w-5" stroke-width="1.5" />
					</button>
				</header>

				<div class="flex-1 overflow-y-auto px-6 py-4">
					{#if items.length === 0}
						<p class="mt-10 text-center text-sm leading-6 text-slate-500">
							カートは空です。<br />
							料金プランの「カートに追加」から選んでください。
						</p>
					{:else}
						<ul class="space-y-4">
							{#each items as item (item.id)}
								<li class="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-4">
									<div>
										<p class="font-semibold text-slate-900">{item.name}</p>
										<p class="mt-0.5 text-sm text-slate-500">
											{yen(item.amount)}{item.period}（税込）
										</p>
									</div>
									<button
										type="button"
										class="text-sm text-slate-400 transition hover:text-red-500"
										onclick={() => cart.remove(item.id)}
									>
										削除
									</button>
								</li>
							{/each}
						</ul>
						{#if cart.has('pack')}
							<p class="mt-3 text-xs text-slate-500">kSuiteパックは全3プロダクトを含むプランです。</p>
						{/if}
					{/if}
				</div>

				<footer class="border-t border-slate-200 px-6 py-4">
					{#if items.length > 0}
						<div class="flex items-center justify-between text-sm">
							<span class="font-medium text-slate-600">月額合計（税込）</span>
							<span class="text-lg font-bold text-slate-900">{yen(total)}{items[0].period}</span>
						</div>
					{/if}
					{#if errorMsg}
						<p class="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{errorMsg}</p>
					{/if}
					<button
						type="button"
						disabled={items.length === 0 || loading}
						class="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
						onclick={checkout}
					>
						{loading ? '開始中…' : 'チェックアウトへ進む'}
					</button>
					<p class="mt-3 text-center text-xs text-slate-400">
						Stripe の安全なチェックアウトページに遷移します
					</p>
				</footer>
			</aside>
		</div>
	{/if}
{/if}
