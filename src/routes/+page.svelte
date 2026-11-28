<script>
	import Icon from '#lib/components/Icon.svelte';
	import ProductCard from '#lib/components/ProductCard.svelte';

	// TODO: 問い合わせ先メールアドレスを確定して差し替え
	const CONTACT_EMAIL = '';

	const products = [
		{
			name: 'kGuide',
			tag: 'AIアプリ構築ガイド',
			description:
			 'やりたいことを日本語で伝えるだけで、kintoneのアプリ設計・フィールド構成・数式の作り方をステップごとに案内。初心者でも自信を持ってアプリを作れます。',
			features: [
				'自然言語でアプリ設計',
				'フィールド・数式の提案',
				'ベストプラクティス提示',
			],
			icon: 'bulb',
		},
		{
			name: '意思決定くん',
			tag: 'AI意思決定支援',
			description:
			 '選択肢の整理からメリット・デメリットの整理、根拠に基づく評価までをAIがサポート。会議を速くし、決定内容を明確な記録として残します。',
			features: [
				'選択肢の構造化',
				'メリット・デメリット整理',
				'決定内容の自動記録',
			],
			icon: 'scale',
		},
		{
			name: 'kintoneホスト型MCPサーバー',
			tag: 'kintone×AIを接続',
			description:
			 'ClaudeなどのAIアシスタントが、kintoneのレコードを読める・書けるようになるホスト型MCPサーバー。サーバーの構築・運用は不要です。',
			features: [
			 'ホスト型で導入即利用',
			 'レコードの読み書き(MCP)',
			 '主要AIツールに対応',
			],
			icon: 'server',
		},
	];
</script>

<!-- Header -->
<header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
		<a href="#" class="flex items-center gap-2.5">
			<span class="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 font-bold text-white">
				k
			</span>
			<span class="text-lg font-bold tracking-tight text-slate-900">kSuite</span>
		</a>
		<nav class="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex">
			<a href="#products" class="transition hover:text-slate-900">プロダクト</a>
			<a href="#pack" class="transition hover:text-slate-900">パック</a>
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
	<!-- Hero -->
	<section class="relative overflow-hidden">
		<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
			<div class="absolute -top-40 left-1/2 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-teal-200/50 blur-3xl"></div>
			<div class="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl"></div>
		</div>

		<div class="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6 sm:py-32">
			<p class="mx-auto inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700">
				<span class="h-4 w-4 text-teal-500"><Icon name="bolt" /></span>
				kintone向けAIプラグイン3点
			</p>
			<h1 class="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
				kintoneに、AIの力を。
			</h1>
			<p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
				kSuiteは、kintoneを拡張するAIプラグインのセットです。<br class="hidden sm:block" />
				アプリは早く構築し、判断は速く決め、AIをkintoneデータに直接つなげます。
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
					それぞれ単体でご購入いただけます。kintoneの「作る・決める・つなぐ」の3つを、AIで底上げします。
				</p>
			</div>
			<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
				{#each products as p}
					<ProductCard
						{...p}
					/>
				{/each}
			</div>
		</div>
	</section>

	<!-- Pack -->
	<section id="pack" class="scroll-mt-20 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-14 sm:py-16">
				<div class="pointer-events-none absolute inset-0" aria-hidden="true">
					<div class="absolute -top-24 right-0 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"></div>
					<div class="absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"></div>
				</div>
				<div class="relative">
					<p class="text-sm font-semibold uppercase tracking-widest text-teal-400">kSuite Pack</p>
					<h2 class="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">3つをまとめて、お得に。</h2>
					<p class="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">
						kGuide・意思決定くん・kintoneホスト型MCPサーバーをセットで利用。
						個別購入よりもお得に、kintone×AIのワークフローを一式揃えられます。
					</p>
					<ul class="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-3 text-sm text-slate-200 sm:flex-row sm:gap-8">
						<li class="flex items-center gap-2"><span class="h-4 w-4 text-teal-400"><Icon name="check" /></span>kGuide</li>
						<li class="flex items-center gap-2"><span class="h-4 w-4 text-teal-400"><Icon name="check" /></span>意思決定くん</li>
						<li class="flex items-center gap-2"><span class="h-4 w-4 text-teal-400"><Icon name="check" /></span>ホスト型MCPサーバー</li>
					</ul>
					<a
						href="#contact"
						class="mt-10 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-500/30 transition hover:bg-teal-400"
					>
						パックの価格を問い合わせる
						<span class="h-5 w-5"><Icon name="arrow" /></span>
					</a>
				</div>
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
		<div class="flex items-center gap-2.5">
			<span class="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold text-white">
				k
			</span>
			<span class="font-bold text-slate-900">kSuite</span>
		</div>
		<p class="text-sm text-slate-500">© 2026 kSuite. All rights reserved.</p>
	</div>
</footer>
