---
title: Runway Devに接続する
summary: Cursor、Claude Desktop、Claude Code、Codexを、MCPでRunway Devアカウントに接続します。認証はOAuthのみです。クライアントの設定にAPIキーは必要ありません。
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: MCPとスキルを1回でインストール
  - /guides/setup: 先にアカウントを作成
---

Runway Devを使うと、コーディングエージェントがエディターから[開発者ポータル](/console/keys)のアカウントを操作できます。APIキーを`mcp.json`にコピーせずに、タスクの検索、Model Routerの管理、ドキュメントの閲覧ができます。

> [!NOTE] 可能であればプラグインをインストールする
> [Runway Devプラグイン](/guides/plugin)には、Runway Dev MCPと、APIを使った構築方法をエージェントに教えるスキルがすでに含まれています。Codex、Cursor、Grok Bot、Claude Codeでは、代わりにプラグインをインストールし、このページの手順は省略してください。

これは、チャットでメディアを作成する生成用MCP（[mcp.runwayml.com](https://mcp.runwayml.com)）とは別のものです。

> [!NOTE] ヒント
> 接続する前に、Runway Devアカウントが必要です。まだない場合は[作成](/guides/setup)してください。

サーバーURLは、Claude以外のすべてのクライアントで同じです。

::sample connect-the-mcp-server--server-address

Claude DesktopとClaude Codeは`https://dev.runwayml.com/mcp/claude`に接続します。このエンドポイントでは新しいキャラクターを作成できません。Runway Devアカウントで作成してください。

アプリでは、サーバーは**Runway Dev**と表示されます。CLIのサーバー識別子には空白を使えないため、以下のコマンドでは`runway-dev-mcp`を使います。

> [!WARNING] 注意
> OAuthの手続きは、普段使っているブラウザで自分で完了してください。サインインや承認の手順の自動化をエージェントに依頼しないでください。

## Cursor {#cursor}

次の内容を`~/.cursor/mcp.json`（またはプロジェクト内の`.cursor/mcp.json`）に貼り付け、Cursorを再起動します。

::sample connect-the-mcp-server--cursor

次に**Settings → MCP**を開き、**Runway Dev**を見つけて接続します。求められたら、ブラウザでアクセスを承認します。

> [!NOTE] 注記
> 既存のRunway Devの項目に`auth.CLIENT_ID`が含まれている場合は、`auth`ブロックを削除し、Cursorを再起動して接続し直します。サインインは、普段使っているブラウザで自分で完了してください。

## Claude Desktop {#claude-desktop}

Claude Desktopは、Claude.aiと同じカスタムコネクタを使います。ワンクリックで、名前とURLが入力された状態の**Add custom connector**が開きます。

[ClaudeにRunway Devを追加](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Runway%20Dev&connectorUrl=https%3A%2F%2Fdev.runwayml.com%2Fmcp%2Fclaude)

## Claude Code {#claude-code}

Claude Codeは、Claude Desktopのコネクタを使いません。ターミナルからサーバーを追加します。

::sample connect-the-mcp-server--claude-code

セッションで`/mcp`を実行し、**runway-dev-mcp**を選択して認証します。

Claude Codeに**Needs authentication**と表示された場合：

1. `/mcp`を実行します。
2. **runway-dev-mcp**を選択します。
3. 普段使っているブラウザで認証を完了します。
4. 同じClaude CodeセッションでMCPツールを再試行します。
5. 認証済みのツールがまだ使えない場合にのみ、新しいセッションを開始してください。

Claude Code 2.1.186以降では、ターミナルから認証を開始することもできます。

```sh ターミナル
claude mcp login runway-dev-mcp
```

Claude Code 2.1.191以降は`--no-browser`に対応しています。このオプションを使うと、ローカルのブラウザを開く代わりに認証URLが表示されます。

::sample connect-the-mcp-server--claude-code-without-a-browser

## Codex {#codex}

Codex CLIからサーバーを追加し、認証します。

::sample connect-the-mcp-server--codex

または、同じURLを`~/.codex/config.toml`に追加します。

::sample connect-the-mcp-server--codex-config-toml

次に`codex mcp login runway-dev-mcp`を実行し、ブラウザでのログインを完了します。

## 接続した後 {#after-you-connect}

エージェントに`whoami`を呼び出すよう依頼します。開発者ポータルのメールアドレスが表示されるはずです。失敗する場合は、上記のクライアントの手順で認証し、同じセッションで再試行してください。

MCPの設定にAPIキーを入れないでください。キーは開発者ポータルに保管し、そこでローテーションできます。
