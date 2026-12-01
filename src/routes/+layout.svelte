<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Cart from '#lib/components/Cart.svelte';

	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>kSuite — kintone向けプラグイン3点セット</title>
</svelte:head>

{@render children()}
<Cart catalog={data.catalog} />
