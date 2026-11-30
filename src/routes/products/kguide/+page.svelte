<script>
	import ProductPage from '#lib/components/ProductPage.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.product.name} — ガイド付きオンボーディングツアー | kSuite</title>
	<meta
		name="description"
		content="kGuideはkintoneアプリ内にガイド付きオンボーディングツアーを作るプラグイン。書面やスクリーンショットのガイドの代わりに、kintoneの中でいつでも更新できる操作案内を。"
	/>
</svelte:head>

<ProductPage product={data.product} pack={data.pack} />
