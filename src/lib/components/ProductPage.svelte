<script>
	import Icon from './Icon.svelte';
	import MediaPlaceholder from './MediaPlaceholder.svelte';
	import PricingCard from './PricingCard.svelte';
	import { getCart } from '#lib/cart.svelte';

	// product = {
	// 	name, tag, audience, description,
	// 	overview: [{ icon, title, description }],
	// 	steps: [string],
	// 	useCases: [{ icon, title, description }],
	// 	ctaTitle, ctaBody, pricing
	// }
	// pack = { name, price, period } — Stripe の kSuiteパック価格（相互参照用）
	let { product, pack } = $props();

	const cart = getCart();
	const inCart = $derived(cart.has(product.pricing.id));
</script>

<!-- Hero -->
<section class="relative overflow-hidden">
		<div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
			<div class="absolute -top-40 left-1/2 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-teal-200/50 blur-3xl"></div>
			<div class="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl"></div>
		</div>

		<div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
			<a href="/#products" class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900">
				<span class="h-4 w-4 rotate-180"><Icon name="arrow" /></span>
				すべてのプロダクトに戻る
			</a>

			<div class="mt-8 flex flex-wrap items-center gap-3">
				<span class="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700">
					<span class="h-4 w-4 text-teal-500"><Icon name="bolt" /></span>
					kSuiteプロダクト
				</span>
				<span class="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600">
					{product.audience}
				</span>
			</div>

			{#if product.hero}
				<h1 class="mt-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 sm:text-6xl">
					{product.hero.headline}
					<br />
					{product.hero.headline2}
				</h1>
				<p class="mt-6 text-lg leading-8 text-slate-600 sm:text-xl">{product.hero.pain}</p>
				<p class="mt-8 text-base font-semibold text-slate-900">{product.name}だと言い切れる：</p>
				<div class="mt-4 grid gap-4 sm:grid-cols-3">
					{#each product.hero.claims as claim}
						<div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100">
								<span class="h-5 w-5"><Icon name={claim.icon} /></span>
							</div>
							<h2 class="mt-3 font-bold text-slate-900">{claim.title}</h2>
							<p class="mt-1.5 text-sm leading-6 text-slate-600">{claim.description}</p>
						</div>
					{/each}
				</div>
			{:else}
				<h1 class="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">{product.name}</h1>
				<p class="mt-3 text-xl font-semibold text-teal-600 sm:text-2xl">{product.tag}</p>
			{/if}

			<div class="mt-8">
				<MediaPlaceholder label="プロダクトのスクリーンショット" sublabel="一目でプロダクトの外観が分かる画面" wide />
			</div>

			<p class="mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{product.description}</p>

			<div class="mt-10 flex flex-col gap-4 sm:flex-row">
				<button
					type="button"
					onclick={() => (inCart ? (cart.open = true) : cart.toggle(product.pricing.id))}
						class="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700"
					>
						{#if inCart}
							カートの表示
						{:else}
							カートに追加
							<span class="h-5 w-5"><Icon name="arrow" /></span>
						{/if}
					</button>
				<a
					href="#overview"
					class="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
				>
					詳しく見る
				</a>
			</div>
		</div>
	</section>

	<!-- Overview -->
	<section id="overview" class="scroll-mt-20 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="max-w-2xl">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Overview</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">このプロダクトがやること</h2>
			</div>
			<div class="mt-12 grid gap-6 sm:grid-cols-2">
				{#each product.overview as item}
					<div class="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
						<div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100">
							<span class="h-5 w-5"><Icon name={item.icon} /></span>
						</div>
						<div>
							<h3 class="font-bold text-slate-900">{item.title}</h3>
							<p class="mt-1.5 text-sm leading-6 text-slate-600">{item.description}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Steps -->
	<section class="py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="max-w-2xl">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">How it works</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">使い方の流れ</h2>
			</div>
			<ol class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
				{#each product.steps as step, i}
					<li class="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
						<span
							class="flex h-9 w-9 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white"
						>
							{i + 1}
						</span>
						<p class="mt-4 text-sm leading-6 text-slate-700">{step}</p>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<!-- Use cases -->
	<section class="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="max-w-2xl">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Use Cases</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">こんな場面で</h2>
			</div>
			<div class="mt-12 grid gap-6 sm:grid-cols-3">
				{#each product.useCases as uc}
					<div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
						<div class="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100">
							<span class="h-5 w-5"><Icon name={uc.icon} /></span>
						</div>
						<h3 class="mt-4 font-bold text-slate-900">{uc.title}</h3>
						<p class="mt-1.5 text-sm leading-6 text-slate-600">{uc.description}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Pricing -->
	<section id="pricing" class="scroll-mt-20 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="mx-auto max-w-2xl text-center">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Pricing</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">料金</h2>
				<p class="mt-4 text-base leading-7 text-slate-600">月額（税込）・1ドメインあたり。</p>
			</div>
			<div class="mx-auto mt-12 max-w-md">
				<PricingCard {...product.pricing} />
			</div>
			<p class="mt-8 text-center text-sm leading-6 text-slate-600">
				3つのプロダクトをまとめてご利用になりたい方には、
				<a href="/#pricing" class="font-semibold text-teal-600 transition hover:text-teal-700">
					kSuiteパック（{pack.price}{pack.period} + 従量課金）
				</a>
				をご用意しています。
			</p>
		</div>
	</section>

	<!-- Media -->
	<section class="border-y border-slate-200 bg-slate-50 py-20 sm:py-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="max-w-2xl">
				<p class="text-sm font-semibold uppercase tracking-widest text-teal-600">Media</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">スクリーンショット・サンプル</h2>
				<p class="mt-4 text-base leading-7 text-slate-600">
					実際のスクリーンショットやサンプルは近々追加予定です。
				</p>
			</div>
			<div class="mt-12 grid gap-4 sm:grid-cols-3">
				<MediaPlaceholder label="メインスクリーンショット" sublabel="アプリ内での実際の画面" wide />
				<MediaPlaceholder label="詳細スクリーンショット" sublabel="設定・操作例" />
				<MediaPlaceholder label="サンプル・デモ" sublabel="実際のユースケースの例" />
			</div>
		</div>
	</section>

	<!-- CTA -->
	<section class="pb-20 sm:pb-24">
		<div class="mx-auto max-w-6xl px-4 sm:px-6">
			<div class="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-14">
				<div class="pointer-events-none absolute inset-0" aria-hidden="true">
					<div class="absolute -top-24 right-0 h-64 w-64 rounded-full bg-teal-500/20 blur-3xl"></div>
					<div class="absolute -bottom-24 left-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl"></div>
				</div>
				<div class="relative">
					<h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">{product.ctaTitle}</h2>
					<p class="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300">{product.ctaBody}</p>
					<div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
						<button
							type="button"
							onclick={() => (inCart ? (cart.open = true) : cart.toggle(product.pricing.id))}
								class="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-teal-500/30 transition hover:bg-teal-400"
							>
								{#if inCart}
									カートの表示
								{:else}
									カートに追加
									<span class="h-5 w-5"><Icon name="arrow" /></span>
								{/if}
							</button>
						<a
							href="/#contact"
							class="inline-flex items-center justify-center rounded-xl border border-slate-600 px-8 py-3.5 text-base font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
						>
							問い合わせる
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
