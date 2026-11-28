<script>
	import Icon from './Icon.svelte';

	let { name, tag, description, features, icon } = $props();
</script>

<div class="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
	<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 transition duration-200 group-hover:bg-teal-600 group-hover:text-white">
		<span class="h-6 w-6"><Icon {icon} /></span>
	</div>

	<p class="mt-5 text-sm font-semibold text-teal-600">{tag}</p>
	<h3 class="mt-1 text-xl font-bold text-slate-900">{name}</h3>
	<p class="mt-3 text-sm leading-6 text-slate-600">{description}</p>

	<ul class="mt-5 space-y-2.5 text-sm text-slate-600">
		{#each features as f}
			<li class="flex items-center gap-2.5">
				<span class="h-4 w-4 shrink-0 text-teal-500"><Icon name="check" /></span>
				{f}
			</li>
		{/each}
	</ul>

	<a
		href="#contact"
		class="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-600 transition hover:text-teal-700"
	>
		問い合わせる
		<span class="h-4 w-4 transition group-hover:translate-x-0.5"><Icon name="arrow" /></span>
	</a>
</div>
