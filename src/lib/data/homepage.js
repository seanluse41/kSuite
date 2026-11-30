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
		title: 'AIによる精密なデータ入出',
		description:
			'AIが見られるフィールドと入力を固定値にロック。AIが勝手に決めた値ではなく、あなたが定義した形でしか入力されない。',
		icon: 'target',
	},
	{
		title: 'プライバシー・セキュリティ・コンプライアンス',
		description:
			'AIが参照できるフィールドを限定できるため、外部に送信してはならないデータを確実に守ります。',
		icon: 'lock',
	},
	{
		title: '社外の方とのAI経由インターフェース',
		description:
			'組織外の方もAI経由であなたのkintoneとやりとりでき、しかも入力形式はあなたの指定どおり。',
		icon: 'users',
	},
];
