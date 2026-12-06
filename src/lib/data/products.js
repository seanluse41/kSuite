// プロダクトページのマーケティング文案（overview/steps/useCases/CTA）。
// 各 /products/* ルートの server loader が Stripe（name/description/価格）と組み立てる。
import { getPlan } from './pricing.js';

const ctaBody = '価格・デモ・導入のご相談は、メールにてお受けしています。お気軽にご連絡ください。';

export const kguide = {
	tag: 'ガイド付きオンボーディングツアー',
	audience: '中堅〜大企業向け',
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
	ctaBody,
	pricing: getPlan('kguide'),
};

export const ishiKetteiKun = {
	tag: 'コメント欄投票で意思決定',
	audience: '中堅〜大企業向け',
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
	ctaBody,
	pricing: getPlan('ishi-kettei-kun'),
};

export const hostedMcp = {
	tag: 'MCPによる精密なAI連携',
	audience: '全規模対応',
	hero: {
		headline: '言い切れる',
		headline2: 'Kintone AI 活用。',
		pain: '便利なAIなのに、なんだか不安。',
		claims: [
			{
				icon: 'target',
				title: '送るデータも、送らないデータも',
				description:
					'クエリでAIが見られるフィールドを選べるため、AIが何を「送った」のか、何を「一切見ずに済ませた」のか、言い切れます。',
			},
			{
				icon: 'lock',
				title: '固定値は、確実に届く',
				description:
					'指定した値は固定値としてロックされ、確実にkintoneへ送信されます。AIが勝手に値を当てはめる・捏造することは構造的に起きません。',
			},
			{
				icon: 'scroll',
				title: '監査ログで、起きたことを全て追跡',
				description:
					'ユーザー単位でツールが付与され、誰がいつどのツールを呼び出したかが詳細ログに残ります。監査とガバナンスにそのまま使えます。',
			},
		],
	},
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
	ctaBody,
	pricing: getPlan('hosted-mcp'),
};
