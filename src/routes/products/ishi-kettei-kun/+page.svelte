<script>
	import ProductPage from '#lib/components/ProductPage.svelte';
	import { ishiKetteiKun } from '#lib/data/products.js';
</script>

<svelte:head>
	<title>意思決定くん — コメント欄投票で意思決定 | kSuite</title>
	<meta
		name="description"
		content="意思決定くんは、kintoneのコメント欄で投票を作成するプラグイン。ユーザー・チームへの自動通知、締切管理、結果の自動共有までを代行し、決定を構造化データとして残します。"
	/>
</svelte:head>

<ProductPage product={ishiKetteiKun} />
