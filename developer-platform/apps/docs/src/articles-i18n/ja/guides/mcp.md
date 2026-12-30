---
outdated: true
title: MCPに接続
summary: コーディングエージェントが、エディタからタスクを調べたり、ルーターを管理したり、ドキュメントを読んだりできるようにします。
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: MCPとスキルを1回でインストール
  - /guides/setup: 先にアカウントを作成
---

## 始める前に {#before-you-start}

[Runway Devのアカウント](/guides/setup)が必要です。Codex、Cursor、Grok Bot、Claude Codeを使っている場合は、代わりに[プラグインをインストール](/guides/plugin)してください。この接続も含まれています。

このMCPは開発者アカウントで使うものです。チャットで画像や動画を作るmcp.runwayml.comのMCPとは別のものです。

## サーバーのアドレス {#server-address}

Claude以外のすべてのクライアントで、このアドレスを使います。

::sample connect-the-mcp-server--server-address

Claudeでは`https://dev.runwayml.com/mcp/claude`を使います。このバージョンでは新しいCharacterを作成できないため、アカウントで作成してください。

> [!INFO] サインインは自分で行う
> どのクライアントでもブラウザが開き、そこでアクセスを許可します。この手順をエージェントに任せたり、設定にAPIキーを追加したりしないでください。

## Cursor {#cursor}

これを`~/.cursor/mcp.json`に追加します。1つのプロジェクトだけで使う場合は`.cursor/mcp.json`に追加します。Cursorを再起動し、MCPの設定を開いてRunway Devに接続します。

::sample connect-the-mcp-server--cursor

以前の設定に`CLIENT_ID`を含む`auth`ブロックがある場合は、そのブロックを削除して接続し直してください。

## Claude Code {#claude-code}

サーバーを追加し、サインインします。

::sample connect-the-mcp-server--claude-code

2つ目のコマンドにはバージョン2.1.186以降が必要です。それより前のバージョンでは、セッションで`/mcp`を実行し、`runway-dev-mcp`を選びます。

ブラウザのないマシンでは、バージョン2.1.191以降でサインイン用のアドレスを表示できます。

::sample connect-the-mcp-server--claude-code-without-a-browser

**Needs authentication**と表示されたら、`/mcp`を実行し、サーバーを選んでサインインします。その後、同じセッションでもう一度ツールを試してください。

## Claudeデスクトップアプリ {#claude-desktop-app}

コネクタの設定を開き、Runway Devという名前のカスタムコネクタを`https://dev.runwayml.com/mcp/claude`のアドレスで追加します。このコネクタはClaude Codeとは共有されません。

## Codex {#codex}

::sample connect-the-mcp-server--codex

または、`~/.codex/config.toml`にアドレスを追加してから、ログインコマンドを実行します。

::sample connect-the-mcp-server--codex-config-toml

## 接続を確認する {#check-the-connection}

エージェントに`whoami`を呼び出すよう頼みます。アカウントのメールアドレスが返るはずです。返らない場合は、上の手順でもう一度サインインしてください。
