// ホームページのコンテンツ（カード文案 + use cases セクション）。
// カードの name・description は Stripe をデータソースとする（server loader が組み立てる）。
export const productCards = [
	{
		slug: 'kguide',
		tag: 'ガイド付きオンボーディング',
		audience: '中堅〜大企業向け',
		features: [
			'アプリ内でツアーを作成',
			'ユーザーはワンタップでツアー開始',
			'データ入力をステップごとに案内',
		],
		useCase:
			'アプリの多い大規模組織、または他部門が作ったアプリへの入力時。書面やスクリーンショットのガイドは不要で、ガイドはkintone内でいつでも更新できます。',
		icon: 'bulb',
		href: '/products/kguide',
	},
	{
		slug: 'ishi-kettei-kun',
		tag: 'コメント欄投票で意思決定',
		audience: '中堅〜大企業向け',
		features: [
			'コメント欄で投票を作成',
			'ユーザー・チームへの自動通知',
			'締切に結果を全員へ自動通知',
		],
		useCase:
			'会議での決定は記録に残りにくいもの。投票が該当レコードのコメント欄に隣接して置かれるため、決定が構造化されたデータとして残り続けます。',
		icon: 'scale',
		href: '/products/ishi-kettei-kun',
	},
	{
		slug: 'hosted-mcp',
		tag: 'MCPによる精密なAI連携',
		audience: '全規模対応',
		features: [
			'1ドメイン1インスタンス・運用ゼロ',
			'フィールド単位でAIが見る情報を選択',
			'固定値でAIのハルシネーションを排除',
			'ユーザー単位の権限管理と詳細ログ',
		],
		useCase:
			'AIに「自由に」ではなく「確実に」働いてほしい場面に。小規模チームから大企業までどなたでも利用できます（詳細は「用途」セクションへ）。',
		icon: 'server',
		href: '/products/hosted-mcp',
	},
];

export const useCases = [
	{
		title: '「どう使うか」が消えない',
		description:
			'アプリの数だけ「操作がわからない」ユーザーが残る。アプリ内のワンタップツアーなら、書面も手引きも不要に。',
		icon: 'bulb',
		product: 'kGuide',
	},
	{
		title: '「決定」が記録に残らない',
		description:
			'会議で出た決定は議事録に埋もれ、データ化されない。コメント欄の投票なら、決定とデータが隣り合って残り続ける。',
		icon: 'scale',
		product: '意思決定くん',
	},
	{
		title: 'AIは使いたい、でも不安',
		description:
			'プライバシーも幻覚も負担に。フィールド単位での情報開示と固定値で、AI連携を「言い切れる」ものに。',
		icon: 'lock',
		product: 'あんしん MCP クリエイター for Kintone',
	},
];
