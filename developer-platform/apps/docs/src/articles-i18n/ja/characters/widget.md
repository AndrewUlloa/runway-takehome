---
title: 埋め込みウィジェット
summary: 1つのscriptタグで、どのWebサイトにもRunwayのキャラクターを追加できます。サーバーも、クライアント上のAPIキーも、Reactも不要です。
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 代わりに自分で通話を作る
  - /characters/create-your-own: 先にキャラクターを作る
---

埋め込みウィジェットは、WebサイトにRunwayのキャラクターを配置する最も簡単な方法です。HTMLにscriptタグを1つ追加するだけで、訪問者はビデオ会話を始められます。バックエンドも、Reactも、クライアントでのAPIキー管理も不要です。

::video k-a7wBVYQrw Webサイトにキャラクターを埋め込む

**役立つリンク：**

* [開発者ポータル](/console/keys)

## ウィジェットを使う場面 {#when-to-use-the-widget}

| | ウィジェット | [React SDK](/characters/integration) |
| - | - | - |
| **セットアップ** | scriptタグ1つ | サーバールート＋React |
| **サーバーの要否** | いいえ | はい |
| **カスタマイズ** | ポータルでの設定 | プログラムによる完全な制御 |
| **最適な用途** | マーケティングページとサポートページ | カスタムアプリ、統合 |

できるだけ手間をかけずに統合したい場合は、ウィジェットを使います。UIとセッションのライフサイクルを完全に制御する必要がある場合は、[React SDK](/characters/integration)を使います。

> [!NOTE] 一般公開
> ウィジェットはすべてブラウザで実行され、サーバー側のAPIキーは関係しません。**ドメインの許可リスト**が主なセキュリティ境界です。一般に公開してよいキャラクターにのみ、ウィジェットを有効にしてください。

## セットアップ {#setup}

### 1. キャラクターを開く {#1-open-your-character}

[開発者ポータル](/console/keys)に移動し、埋め込みたいキャラクターをクリックします。

![開発者ポータルのキャラクター詳細ページ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/1-character-detail.webp)

### 2. Embedタブを設定する {#2-configure-the-embed-tab}

**Embed**タブに移動します。許可するオリジンを1つ以上追加し（ローカル開発なら`http://localhost:3000`など）、サイトに合わせて上限とスタイルを調整します。各設定の詳細は、下の[設定](#configuration)をご覧ください。

![埋め込みコード、許可するオリジン、インターフェースの設定を表示したEmbedタブ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/2-embed-tab-top.webp)

### 3. プレビューして埋め込みコードをコピーする {#3-preview-and-copy-the-embed-code}

**Preview**で変更を確認してから、ページ上部に表示されるscriptタグをコピーします。

![右下にランチャーが表示されたウィジェットのプレビュー](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/5-preview.webp)

### 4. サイトにscriptタグを追加する {#4-add-the-script-tag-to-your-site}

スニペットを、サイトのHTMLの`</body>`終了タグの前に貼り付けます。

::sample add-the-widget-to-a-site--widget-html

これで完了です。ページを再読み込みすると、隅にウィジェットのランチャーが表示されます。訪問者はクリックしてキャラクターとの会話を始められます。

## 設定 {#configuration}

すべての設定は、開発者ポータルの**Embed**タブで管理します。

### 許可するオリジン {#allowed-origins}

ウィジェットは、明示的に許可したオリジンでのみ読み込まれます。**Allowed origins**セクションに、本番のドメイン（およびステージングやプレビューのドメイン）を追加してください。

リストにないオリジンからのリクエストは拒否されます。

### 上限 {#limits}

| 設定 | 説明 |
| - | - |
| **Max Duration** | セッションの最大時間（秒、既定：120） |
| **Max Daily** | 1日あたりの最大通話数 |

### インターフェース {#interface}

ウィジェットの見た目をブランドに合わせてカスタマイズできます。

* **Icon** — 既定のアイコンを使うか、独自の画像をアップロードします
* **Label** — アイコンの横のテキストラベルを切り替えます（「お困りですか？」など）
* **Colors** — アイコンとラベルの色、背景色、CTAの色を設定します
* **CTA copy** — 行動を促すテキストをカスタマイズします（「何でも聞いてください」など）
* **Layout** — コンパクト表示とフル展開表示、および最初から展開するかどうかを選びます
* **Video call** — 円形とフルのビデオ通話の形を選びます
* **Placement** — ウィジェットの位置を決めます（右下など）

### オプション {#options}

* **Share screen automatically** — 有効にすると、通話の開始時に、訪問者の画面が自動的にキャラクターと共有されます

## トラブルシューティング {#troubleshooting}

* **ウィジェットが読み込まれない：** ページのオリジンが**Allowed origins**のリストにあることを確認してください。オリジンは、プロトコルとポートを含めて完全に一致する必要があります。
* **scriptタグの位置：** ページのコンテンツが先に読み込まれるように、`<script>`タグは`</body>`終了タグの前に置いてください。
* **クレジットがない場合：** 訪問者が通話を始める前に、Runway Devアカウントにクレジットがあることを確認してください。

### 次のステップ {#next-steps}

- [統合を構築する](/characters/integration)：UIとセッションのライフサイクルを完全に制御するには、React SDKで独自の統合を構築します。
