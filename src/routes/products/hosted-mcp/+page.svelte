<script>
	import ProductPage from '#lib/components/ProductPage.svelte';
	import { getPlan } from '#lib/pricing.js';

	const product = {
		name: 'kintoneホスト型MCPサーバー',
		tag: 'MCPによる精密なAI連携',
		audience: '全規模対応',
		description:
		 '1ドメイン1インスタンスでプロビジョニングされるホスト型MCPサーバー。アプリにインストールしてインテントベースのツールを定義するだけで、MCPサーバーを接続できるあらゆるAIが、あなたのkintoneを「確実に」使うようになります。',
		overview: [
			{
				icon: 'bolt',
				title: 'インテントベースのツール',
				description:
				 'アプリ内で意図（インテント）に基づいたツールを定義。MCPを接続できるあらゆるAIが、そのツールを理解して呼び出せます。',
			},
			{
				icon: 'target',
				title: 'フィールド単位で見せる情報を選択',
				description:
				 'クエリでAIが見られるフィールドを選べるため、AIは許可したフィールド以外を一切見ません。',
			},
			{
				icon: 'lock',
				title: '固定値でハルシネーションを排除',
				description:
				 '特定の入力を固定値にロック。AIが勝手に値を当てはめる・幻覚で値を捏造する問題を構造的に防ぎます。',
			},
			{
				icon: 'users',
				title: 'ユーザー単位の権限と詳細ログ',
				description:
				 'ツールはユーザー単位で付与でき、機能の豊富なログで何が起きたかを完全に追跡できます。',
			},
		],
		steps: [
		 'ドメインごとに1インスタンスがプロビジョニングされる',
		 'アプリにインストールし、インテントベースのツールを定義する',
		 'MCPを接続できる任意のAIからツールを呼び出す',
		 'ユーザーごとにツールを付与し、ログで監査する',
		],
		useCases: [
			{
				icon: 'target',
				title: 'AIによる精密なデータ入出',
				description:
				 'AIが見られるフィールドと入力を固定値にロック。AIが勝手に決めた値ではなく、あなたが定義した形でしか入力されません。',
			},
			{
				icon: 'lock',
				title: 'プライバシー・セキュリティ・コンプライアンス',
				description:
				 'AIが参照できるフィールドを限定できるため、外部に送信してはならないデータを確実に守ります。',
			},
			{
				icon: 'users',
				title: '社外の方とのAI経由インターフェース',
				description:
				 '組織外の方もAI経由であなたのkintoneとやりとりでき、しかも入力形式はあなたの指定どおりです。',
			},
		],
		ctaTitle: 'AIに「確実に」働いてもらう',
		ctaBody:
		 '価格・デモ・導入のご相談は、メールにてお受けしています。お気軽にご連絡ください。',
		pricing: getPlan('hosted-mcp'),
	};
</script>

<svelte:head>
	<title>kintoneホスト型MCPサーバー — 精密なAI連携 | kSuite</title>
	<meta
		name="description"
		content="kintoneホスト型MCPサーバーは、1ドメイン1インスタンスでプロビジョニングされるホスト型MCPサーバー。フィールド単位の情報開示、固定値、ユーザー単位の権限管理と詳細ログで、AIに確実に働いてもらえます。"
	/>
</svelte:head>

<ProductPage {product} />
