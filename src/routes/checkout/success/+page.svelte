<script>
	import { onMount } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { getCart } from '#lib/cart.svelte';

	let { data } = $props();
	const cart = getCart();
	// ページの load 結果はトップレベルにも data.page にも存在し得る（バージョン差に耐えるためフォールバック）。
	const page = data.page ?? data;
	const yen = (n) => '¥' + n.toLocaleString('ja-JP');

	// 購入完了後はカートをクリア。
	// success_url へのリダイレクトは Stripe が支払い成立時のみ行うため、
	// session_id が存在すればクリアしてよい（payment_status の API 反映タイミングに依存しない）。
	onMount(() => {
		if (page.hasSession) cart.clear();
	});
</script>

<header class="border-b border-slate-200 bg-white">
	<div class="mx-auto flex h-16 max-w-6xl items-center px-4 sm:px-6">
		<Header />
	</div>
</header>

<main class="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
	<div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 ring-1 ring-teal-100">
		<span class="h-8 w-8 text-teal-600"><Icon name="check" /></span>
	</div>
	<h1 class="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">ご注文ありがとうございます</h1>

	{#if data.paid}
		<p class="mt-4 text-base leading-7 text-slate-600">
			サブスクリプションが有効になりました。ご利用開始までの案内を
			{#if data.email}<span class="font-medium text-slate-900">{data.email}</span>{:else}ご登録のメールアドレスへ{/if}
			送信しています。
		</p>
		{#if data.total != null}
			<p class="mt-6 text-2xl font-bold text-slate-900">
				{yen(data.total)}
				<span class="text-base font-medium text-slate-500">/月（税込）</span>
			</p>
		{/if}
	{:else}
		<p class="mt-4 text-base leading-7 text-slate-600">
			お支払いが完了した場合は、確認のメールをお送りしています。<br />
			メールが届いていない場合は、お問い合わせください。
		</p>
	{/if}

	<a
		href="/"
		class="mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700"
	>
		トップへ戻る
	</a>
</main>
