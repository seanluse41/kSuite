<script>
	import Icon from './Icon.svelte';

	let { label, sublabel = '', wide = false, tall = false } = $props();
</script>

<div
	class={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-6 text-center ${
		wide ? 'sm:col-span-2 aspect-video sm:aspect-auto' : 'aspect-video sm:aspect-auto'
	} ${tall ? 'sm:row-span-2 min-h-64' : 'min-h-48'}`}
>
	<span class="h-8 w-8 text-slate-300">
		<Icon name="target" />
	</span>
	<p class="text-sm font-semibold text-slate-400">{label}</p>
	{#if sublabel}<p class="text-xs text-slate-400">{sublabel}</p>{/if}
</div>
