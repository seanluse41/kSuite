<script>
	import ProductPage from '#lib/components/ProductPage.svelte';
	import { getPlan } from '#lib/pricing.js';

	const product = {
		name: '意思決定くん',
		tag: 'コメント欄投票で意思決定',
		audience: '中堅〜大企業向け',
		description:
		 'アプリのコメント欄でそのまま投票を作成できるプラグイン。決定は会議の中で行われがちで、議事録に残してもデータ化は難しいもの。意思決定くんは、投票を該当レコードのコメント欄に隣接して置き、決定を構造化されたデータとして残します。',
		overview: [
			{
				icon: 'scale',
				title: 'コメント欄で投票を作成',
				description:
				 '議事録を作る代わりに、該当レコードのコメント欄に投票をそのまま作成。決定とデータが隣り合って残ります。',
			},
			{
				icon: 'bolt',
				title: 'ユーザー・チームへの自動通知',
				description:
				 '投票を開始したら、指定したユーザーとチームに自動で通知。該当する人にだけ、確実に届きます。',
			},
			{
				icon: 'target',
				title: '締切と結果の自動共有',
				description:
				 '締切に達すると、投票の結果を指定した全ユーザーに自動で通知。追いの連絡や集計作業は不要です。',
			},
		],
		steps: [
			'レコードのコメント欄から投票を作成する',
			'指定したユーザー・チームに自動通知される',
			'締切まで投票が進行する',
			'締切に達すると、結果を全員に自動通知',
		],
		useCases: [
			{
				icon: 'users',
				title: '会議後の決定を残す',
				description:
				 '会議で出た決定は、議事録に埋もれてデータ化されにくいもの。投票として残すことで、意思決定が構造化データになります。',
			},
			{
				icon: 'scale',
				title: '決定をデータと一緒に',
				description:
				 '投票がコメント欄にあるため、「何のレコードについて、何が、どのように決まったか」が一目で分かります。',
			},
			{
				icon: 'check',
				title: '追いつめ作業の排除',
				description:
				 '通知も集計も締切も自動。担当者は投票を作るだけで、あとはプラグインにお任せできます。',
			},
		],
		ctaTitle: '意思決定くんで、決定をデータにする',
		ctaBody:
		 '価格・デモ・導入のご相談は、メールにてお受けしています。お気軽にご連絡ください。',
		pricing: getPlan('ishi-kettei-kun'),
	};
</script>

<svelte:head>
	<title>意思決定くん — コメント欄投票で意思決定 | kSuite</title>
	<meta
		name="description"
		content="意思決定くんは、kintoneのコメント欄で投票を作成するプラグイン。ユーザー・チームへの自動通知、締切管理、結果の自動共有までを代行し、決定を構造化データとして残します。"
	/>
</svelte:head>

<ProductPage {product} />
