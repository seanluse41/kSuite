<script>
	import ProductPage from '#lib/components/ProductPage.svelte';
	import { getPlan } from '#lib/pricing.js';

	const product = {
		name: 'kGuide',
		tag: 'ガイド付きオンボーディングツアー',
		audience: '中堅〜大企業向け',
		description:
		 'アプリ内にガイド付きオンボーディングツアーを作るプラグイン。書面のガイドやスクリーンショットの資料を作らず、kintoneの中でそのまま操作案内ができます。ユーザーはツアーを起動するだけで、データの入れ方をステップごとに案内されます。',
		overview: [
			{
				icon: 'bulb',
				title: 'アプリ内でツアーを作成',
				description:
				 '管理者がkintoneアプリの中で、オンボーディングツアーをネイティブに作成。外部ツールやドキュメント管理は不要です。',
			},
			{
				icon: 'bolt',
				title: 'ワンタップでツアー開始',
				description:
				 '操作手順がわからないユーザーは、ワンタップでツアーを起動。フィールドの意味から入力の仕方まで、画面を追って案内されます。',
			},
			{
				icon: 'check',
				title: 'ガイドをいつでも更新できる',
				description:
				 'アプリが変わったらツアーもその場で更新。古い書面やスクリーンショットの資料が放置されることはありません。',
			},
		],
		steps: [
			'管理者がアプリ内のオンボーディングツアーを作成する',
			'ツアーをアプリに公開する',
			'ユーザーがワンタップでツアーを開始する',
			'画面を追って、データ入力をステップごとに案内される',
		],
		useCases: [
			{
				icon: 'users',
				title: 'アプリの多い大規模組織',
				description:
				 'アプリ数が多いほど「どう使うか」の負担は増える。各アプリにツアーを置くだけで、手引き資料を廃止できます。',
			},
			{
				icon: 'scale',
				title: '他部門が作ったアプリの入力',
				description:
				 '自分たちで作っていないアプリでも、ツアーがあれば迷わずデータを入れられます。部門間の手引きも不要に。',
			},
			{
				icon: 'target',
				title: '書面・スクリーンショットの代替',
				description:
				 'PDFマニュアルやスクリーンショット集は更新が追いつきにくいもの。ツアーはkintoneの中でいつでも修正できます。',
			},
		],
		ctaTitle: 'kGuideで「使われないアプリ」をなくす',
		ctaBody:
		 '価格・デモ・導入のご相談は、メールにてお受けしています。お気軽にご連絡ください。',
		pricing: getPlan('kguide'),
	};
</script>

<svelte:head>
	<title>kGuide — ガイド付きオンボーディングツアー | kSuite</title>
	<meta
		name="description"
		content="kGuideはkintoneアプリ内にガイド付きオンボーディングツアーを作るプラグイン。書面やスクリーンショットのガイドの代わりに、kintoneの中でいつでも更新できる操作案内を。"
	/>
</svelte:head>

<ProductPage {product} />
