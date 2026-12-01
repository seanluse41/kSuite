<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Cart from '#lib/components/Cart.svelte';
	import { setCart, Cart as CartModel } from '#lib/cart.svelte';
	import { onMount } from 'svelte';

	let { children, data } = $props();

	// 全局なカート状態（ランズ版）。SSR 用インスタンスとクライアント用は別物になる。
	const cart = new CartModel();
	setCart(cart);
	// localStorage の復元はマウント後（SSR 段階では読めない）
	onMount(() => cart.hydrate());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>kSuite — kintone向けプラグイン3点セット</title>
</svelte:head>

{@render children()}
<Cart catalog={data.catalog} />
