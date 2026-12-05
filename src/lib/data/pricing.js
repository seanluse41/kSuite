// 料金プランの文案（特徴・注記）。
// プラン名・価格・期間は Stripe をデータソースとする（src/lib/catalog.js）。
export const plans = [
	{
		id: 'kguide',
		note: '1ドメインあたり',
		features: [
			'ガイド付きオンボーディングツアー',
			'アプリ内でのツアー作成・更新',
			'ユーザーはワンタップでツアー開始',
		],
	},
	{
		id: 'ishi-kettei-kun',
		note: '1ドメインあたり',
		features: [
			'コメント欄での投票作成',
			'ユーザー・チームへの自動通知',
			'締切に結果を全員へ自動通知',
		],
	},
	{
		id: 'hosted-mcp',
		note: '1ドメインあたり + 従量課金',
		features: [
			'1ドメイン1インスタンス・運用ゼロ',
			'インテントベースのツール定義',
			'フィールド単位の可視化と固定値',
			'ユーザー単位の権限管理と詳細ログ',
		],
	},
];

export const pack = {
	id: 'pack',
	note: '+ 従量課金（あんしん MCP クリエイター for Kintone）',
	// features の index 2（個別購入より〜）は +page.server.js が
	// Stripe 価格から計算して置換する（ここは書式参照用）。
	features: [
		'全3プロダクトを含む',
		'kGuide・意思決定くん・あんしん MCP クリエイター for Kintone',
		'個別購入（¥1,500/月）より¥500/月お得',
	],
};

export const getPlan = (id) => plans.find((p) => p.id === id);
