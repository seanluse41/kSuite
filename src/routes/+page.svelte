<script>
	import { onMount } from 'svelte';
	import Header from '#lib/components/Header.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ProductCard from '#lib/components/ProductCard.svelte';
	import PricingCard from '#lib/components/PricingCard.svelte';

	let { data } = $props();

	// TODO: 問い合わせ先メールアドレスを確定して差し替え
	const CONTACT_EMAIL = '';

	// チェックアウトをキャンセルして戻ってきた場合のバナー
	let checkoutCancelled = $state(false);
	onMount(() => {
		if (new URLSearchParams(window.location.search).get('checkout') === 'cancelled') checkoutCancelled = true;
	});
</script>

<!-- Header -->
<header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
		<Header />
		<nav class="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex">
			<a href="#products" class="transition hover:text-slate-900">プロダクト</a>
			<a href="#use-cases" class="transition hover:text-slate-900">用途</a>
			<a href="#pricing" class="transition hover:text-slate-900">料金</a>
			<a href="#contact" class="transition hover:text-slate-900">お問い合わせ</a>
		</nav>
		<a
			href="#contact"
			class="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
		>
			問い合わせ
		</a>
	</div>
</header>

<main>
	{#if checkoutCancelled}
		<div class="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-sm text-amber-800">
			チェックアウトをキャンセルしました。
			<a href="/#pricing" class="font-semibold underline transition hover:text-amber-900">プランを再選択する</a>
		</div>
	{/if}
	<!-- Hero -->
	<section class="relative overflow-hidden">
		<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
			<div class="absolute -top-40 left-1/2 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-teal-200/50 blur-3xl"></div>
			<div class="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl"></div>
		</div>

		<div class="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
			<p class="mx-auto inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700">
				<span class="h-4 w-4 text-teal-500"><Icon name="bolt" /></span>
				kintone向けプラグイン3点
			</p>
			<h1 class="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
				kintoneの課題を、シンプルに、手頃な価格で。
			</h1>
			<p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
				kSuiteは、kintoneを拡張するプラグインの3点セット。<br class="hidden sm:block" />
				ガイド付きオンボーディングツアー、コメント欄投票による意思決定、言い切れるAI連携。
				単体でもパックでも、わかりやすい月額で。
			</p>
			<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href="#products"
					class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700 sm:w-auto"
				>
					プロダクトを見る
					<span class="h-5 w-5"><Icon name="arrow" /></span>
				</a>
				<a
					href="#contact"
					class="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
				>
					問い合わせる
				</a>
			</div>
			<p class="mt-8 text-sm text-slate-500">個別購入 / 3点セットパック に対応</p>
		</div>
	</section>

	<!-- Products -->
	<section id="products" class="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="mx-auto max-w-2xl text-center">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Products</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">3つのプロダクト</h2>
				<p class="mt-4 text-base leading-7 text-slate-600">
					それぞれ単体でご購入いただけます。「人をガイドする」「意見をまとめる」「AIにつなぐ」— kintoneの3つの課題をカバーします。
				</p>
			</div>
			<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each data.productCards as p}
					<ProductCard
						{...p}
					/>
				{/each}
			</div>
		</div>
	</section>

	<!-- Use cases -->
	<section id="use-cases" class="scroll-mt-20 border-y border-slate-200 bg-white py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="mx-auto max-w-2xl text-center">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Use Cases</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">kintoneの課題は、こんな形です</h2>
				<p class="mt-4 text-base leading-7 text-slate-600">
					それぞれのプロダクトが1つの課題を引き受けます。シンプルで、手頃な価格で。
				</p>
			</div>
			<div class="mt-14 grid gap-10 sm:grid-cols-3">
				{#each data.useCases as uc}
					<div class="text-center sm:text-left">
						<div class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 sm:mx-0">
							<span class="h-6 w-6"><Icon name={uc.icon} /></span>
						</div>
						<h3 class="mt-4 text-lg font-bold text-slate-900">{uc.title}</h3>
						<p class="mt-2 text-sm leading-6 text-slate-600">{uc.description}</p>
						<p class="mt-3 text-xs font-semibold tracking-wide text-teal-600">{uc.product}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Pricing -->
	<section id="pricing" class="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="mx-auto max-w-2xl text-center">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Pricing</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">料金プラン</h2>
				<p class="mt-4 text-base leading-7 text-slate-600">
					すべて1ドメインあたりの月額（税込）。個別購入も、3つまとめてパックでも、お選びいただけます。
				</p>
			</div>
			<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each data.plans as plan}
					<PricingCard {...plan} />
				{/each}
				<PricingCard {...data.pack} highlight />
			</div>
		</div>
	</section>

	<!-- Contact -->
	<section id="contact" class="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-2xl px-4 text-center sm:px-6">
			<h2 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">お問い合わせ</h2>
			<p class="mt-4 text-base leading-7 text-slate-600">
				価格・デモ・導入のご相談は、メールにてお受けしています。<br class="hidden sm:block" />
				お気軽にご連絡ください。
			</p>
			{#if CONTACT_EMAIL}
				<a
					href="mailto:{CONTACT_EMAIL}"
					class="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700"
				>
					{CONTACT_EMAIL}
				</a>
			{:else}
				<p class="mt-8 inline-block rounded-xl border border-dashed border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-400">
					メールアドレスは近日公開
				</p>
			{/if}
		</div>
	</section>
</main>

<!-- Footer -->
<footer class="border-t border-slate-200 bg-white py-10">
	<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
		<Header />
		<p class="text-sm text-slate-500">© 2026 kSuite. All rights reserved.</p>
	</div>
</footer>
