---
outdated: true
title: プラグインをインストール
summary: コーディングエージェントにRunway Devの使い方を教えます。1回のインストールでスキルが追加され、アカウントにも接続します。
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: プラグインなしで接続
  - /guides/setup: アプリに必要なキーを作成
---

## 追加される機能 {#what-it-adds}

- **アカウントへの接続**：エージェントがモデル、上限、料金を調べたり、Model Routersを設定したり、Charactersを管理したり、タスクが失敗した理由を調べたりできます。
- **スキル**：SDK、モデル、Model Routers、Characters、Recipes、Workflowsの使い方をエージェントに示します。

プラグイン自体は画像や動画を作りません。それはアプリがAPIを通して行います。

## Codex {#codex}

これをターミナルで実行します。最後の行でブラウザが開くので、サインインします。その後、新しいセッションを始めてください。

::sample install-the-coding-agent-plugin--codex

Runway Devは**Plugins**タブからも探せます。Codexのコマンドラインで`/plugins`と入力することもできます。インストールはどちらか一方からだけにしてください。コードエディタ用のCodex拡張機能はプラグインに対応していません。

## Cursor {#cursor}

Agentチャットにこれを入力し、**Install**を選びます。

::sample install-the-coding-agent-plugin--cursor

または、サイドバーの**Customize**を開き、Runway Devを検索します。

## Grok Bot {#grok-bot}

Grok BotをインストールしたMacでこれを実行し、**Add**で確定します。**Connect apps**の**Installed**にRunway Devが表示されます。

::sample install-the-coding-agent-plugin--grok-bot

## Claude Code {#claude-code}

これをターミナルで実行し、サインインしてから新しいセッションを始めます。ClaudeデスクトップアプリのCodeタブでも使えます。

::sample install-the-coding-agent-plugin--claude-code

バージョン2.1.186より前では、最後の行の代わりに、セッションで`/mcp`を実行してサインインします。

古いプラグインがすでにある場合は、更新して再起動します。

::sample install-the-coding-agent-plugin--claude-code-update

Claudeでは、この接続から新しいCharacterを作成できません。先にアカウントで作成してください。

## その他のエージェント {#other-agents}

[MCPに接続](/guides/mcp)してから、スキルをインストールします。`<agent>`は、`gemini-cli`や`github-copilot`など、使っているエージェントの名前に置き換えてください。

::sample install-the-coding-agent-plugin--other-agents

どの連携にも最初の2つのスキルが必要です。作るものに合わせてほかのスキルを追加します。すべてのプロジェクトで使うには`-g`を付けてください。

| スキル | 内容 |
| --- | --- |
| `runway-dev-setup` | アカウントとプロジェクト |
| `runway-dev` | ドキュメント、キー、SDK、エラー |
| `runway-dev-models` | 動画、画像、音声のモデル |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Charactersとライブセッション |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | 公開済みのWorkflows |

> [!WARNING] スキルのインストール方法は1つにする
> プラグインにはすでにスキルが含まれています。別にインストールすると、エージェントがすべてのスキルを2回読み込みます。

## 動作を確認 {#check-that-it-works}

どのRunway Devアカウントでサインインしているかをエージェントに尋ねます。それから、「このRunwayのタスクが失敗した理由を調べて」のような最初の作業を試してください。

サインインは自分で行い、プラグインの設定にAPIキーを入れないでください。
