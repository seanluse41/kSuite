<script>
	import Header from '#lib/components/Header.svelte';

	let { children } = $props();
</script>

<header class="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
		<Header />
		<nav class="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex">
			<a href="/#products" class="transition hover:text-slate-900">プロダクト</a>
			<a href="/#use-cases" class="transition hover:text-slate-900">用途</a>
			<a href="/#pricing" class="transition hover:text-slate-900">料金</a>
			<a href="/#contact" class="transition hover:text-slate-900">お問い合わせ</a>
		</nav>
		<a
			href="/#contact"
			class="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
		>
			問い合わせ
		</a>
	</div>
</header>

<main>
	{@render children()}
</main>

<footer class="border-t border-slate-200 bg-white py-10">
	<div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
		<Header />
		<p class="text-sm text-slate-500">© 2026 kSuite. All rights reserved.</p>
	</div>
</footer>
