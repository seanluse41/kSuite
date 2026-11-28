<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>kSuite — kintone向けAIプラグイン3点セット</title>
</svelte:head>

{@render children()}
