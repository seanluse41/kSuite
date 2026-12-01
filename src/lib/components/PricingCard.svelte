<script>
	import Icon from './Icon.svelte';
	import { cart } from '#lib/cart.js';

	// plan = { id, name, price, period, note, features, highlight, amount }
	let { id, name, price, period, note, features, highlight = false } = $props();

	const inCart = $derived($cart.includes(id));
</script>

<div
	class={`relative flex h-full flex-col rounded-2xl p-8 ${
		highlight ? 'border-2 border-teal-600 bg-white shadow-lg' : 'border border-slate-200 bg-white shadow-sm'
	}`}
>
	{#if highlight}
		<span class="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-600 px-4 py-1 text-xs font-bold text-white">
			おすすめ
		</span>
	{/if}

	<h3 class="text-lg font-bold text-slate-900">{name}</h3>

	<div class="mt-4 flex items-baseline gap-1">
		<span class="text-4xl font-bold tracking-tight text-slate-900">{price}</span>
		<span class="text-sm font-medium text-slate-500">{period}</span>
	</div>
	{#if note}
		<p class="mt-1.5 text-sm text-slate-500">{note}</p>
	{/if}

	<ul class="mt-6 space-y-2.5 text-sm text-slate-600">
		{#each features as f}
			<li class="flex items-start gap-2.5">
				<span class="mt-0.5 h-4 w-4 shrink-0 text-teal-500"><Icon name="check" /></span>
				{f}
			</li>
		{/each}
	</ul>

	<div class="mt-auto">
		<button
			type="button"
			onclick={() => cart.toggle(id)}
			class={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition ${
				highlight
					? 'bg-teal-600 text-white shadow-md shadow-teal-600/20 hover:bg-teal-700'
					: inCart
						? 'border border-teal-300 bg-teal-50 text-teal-700'
						: 'border border-slate-300 text-slate-700 hover:border-slate-400 hover:bg-slate-50'
			}`}
		>
			{#if inCart}
				<span class="h-4 w-4 text-teal-500"><Icon name="check" /></span>
				カートに追加済み
			{:else}
				カートに追加
			{/if}
		</button>
	</div>
</div>
