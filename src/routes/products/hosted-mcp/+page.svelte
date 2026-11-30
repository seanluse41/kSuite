<script>
	import ProductPage from '#lib/components/ProductPage.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.product.name} — 精密なAI連携 | kSuite</title>
	<meta
		name="description"
		content="kintoneホスト型MCPサーバーは、1ドメイン1インスタンスでプロビジョニングされるホスト型MCPサーバー。フィールド単位の情報開示、固定値、ユーザー単位の権限管理と詳細ログで、AIに確実に働いてもらえます。"
	/>
</svelte:head>

<ProductPage product={data.product} pack={data.pack} />
