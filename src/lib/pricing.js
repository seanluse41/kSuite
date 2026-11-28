// 料金プランの単一のデータソース。
// ホームページのプロダクトカード、料金セクション、プロダクトページの料金セクションで共用。
export const plans = [
	{
		id: 'kguide',
		name: 'kGuide',
		price: '¥500',
		period: '/月',
		note: '1ドメインあたり',
		features: [
			'ガイド付きオンボーディングツアー',
			'アプリ内でのツアー作成・更新',
			'ユーザーはワンタップでツアー開始',
		],
	},
	{
		id: 'ishi-kettei-kun',
		name: '意思決定くん',
		price: '¥500',
		period: '/月',
		note: '1ドメインあたり',
		features: [
			'コメント欄での投票作成',
			'ユーザー・チームへの自動通知',
			'締切に結果を全員へ自動通知',
		],
	},
	{
		id: 'hosted-mcp',
		name: 'kintoneホスト型MCPサーバー',
		price: '¥500',
		period: '/月',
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
	name: 'kSuiteパック',
	price: '¥1,000',
	period: '/月',
	note: '+ 従量課金（ホスト型MCP）',
	features: [
		'全3プロダクトを含む',
		'kGuide・意思決定くん・ホスト型MCPサーバー',
		'個別購入（¥1,500/月）より¥500/月お得',
	],
};

export const getPlan = (id) => plans.find((p) => p.id === id);
