<script>
	import ProductPage from '#lib/components/ProductPage.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.product.name} — コメント欄投票で意思決定 | kSuite</title>
	<meta
		name="description"
		content="意思決定くんは、kintoneのコメント欄で投票を作成するプラグイン。ユーザー・チームへの自動通知、締切管理、結果の自動共有までを代行し、決定を構造化データとして残します。"
	/>
</svelte:head>

<ProductPage product={data.product} pack={data.pack} />
