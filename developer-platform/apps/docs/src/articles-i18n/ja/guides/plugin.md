---
title: Runway Devプラグインをインストールする
summary: Codex、Cursor、Grok Bot、Claude CodeにRunway Devプラグインをインストールすると、コーディングエージェントにRunway Dev MCPとRunway Devのスキルを一度に追加できます。
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: プラグインなしで接続
  - /guides/setup: アプリに必要なキーを作成
---

Runway Devプラグインを一度インストールするだけで、コーディングエージェントがRunway Devで構築できるようになります。次の2つが含まれています。

* **Runway Dev MCP**は、エージェントをRunway Devアカウントに接続します。エージェントは、プロジェクトで使えるモデルとその上限や価格の確認、Model Routerの設定、キャラクターの管理、失敗したタスクやルーティングの判断の調査ができます。
* **スキル**は、公式SDKでAPIを統合する方法と、モデル、Model Router、キャラクター、レシピ、ワークフローを使って構築する方法をエージェントに教えます。

プラグイン自体はメディアを生成しません。生成は、APIを通じてアプリで実行されます。

> [!NOTE] ヒント
> エージェントが対応している場合は、プラグインをインストールしてください。一度のインストールで、Runway Dev MCPとスキルの両方が設定されます。プラグインに対応していないエージェントは、[その他のエージェント](#other-agents)の手順に従ってください。

## Codex {#codex}

ターミナルで次のコマンドを実行します。

::sample install-the-coding-agent-plugin--codex

最後のコマンドを実行するとブラウザが開き、Runway Devアカウントにサインインできます。プラグインを使うには、新しいCodexセッションを開始します。

Runway Devは、ChatGPTとCodexが共有するプラグインディレクトリにもあります。そこからインストールするには、[プラグインディレクトリのRunway Dev](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f4026088191ac7238d242beecad)を開くか、**Plugins**タブで検索するか、Codex CLIで`/plugins`と入力します。エージェントがスキルを二重に読み込まないように、どちらか一方からのみインストールしてください。

Codex IDE拡張機能はプラグインに対応していません。

## Cursor {#cursor}

CursorのAgentチャットに次のように入力し、**Install**を選択します。

::sample install-the-coding-agent-plugin--cursor

サイドバーの**Customize**を開き、**Runway Dev**を検索して**Install**を選択し、ユーザーまたはプロジェクトのスコープを選ぶこともできます。プラグインは[Cursor Marketplace](https://cursor.com/marketplace/runway/runway-api)に掲載されています。

## Grok Bot {#grok-bot}

[Grok Bot用のRunway Dev](https://x.ai/bot/plugin/78556856)を開き、**Add to Grok Bot**を選択して、Grok Botで**Add**を選んで確定します。Grok BotをインストールしたMacでは、同じインストールリンクをターミナルから開くこともできます。

::sample install-the-coding-agent-plugin--grok-bot

**Connect apps**の**Installed**に、Runway Devが表示されていることを確認します。

## Claude Code {#claude-code}

ターミナルで次のコマンドを実行します。

::sample install-the-coding-agent-plugin--claude-code

最後のコマンドを実行するとブラウザが開き、Runway Devアカウントにサインインできます。2.1.186より古いバージョンのClaude Codeでは、代わりにセッションで`/mcp`を実行し、Runway Devサーバーを選択します。プラグインを使うには、新しいClaude Codeセッションを開始します。これらの手順は、ClaudeデスクトップアプリのCodeタブでも使えます。

Claude Codeのセッション内で、`/plugin install runway-api@claude-plugins-official`を使ってインストールすることもできます。プラグインは、[AnthropicのプラグインディレクトリのRunway Dev](https://claude.com/plugins/runway-dev)に掲載されています。

以前のバージョンのプラグインをインストールしている場合は、更新してからClaude Codeを再起動します。

::sample install-the-coding-agent-plugin--claude-code-update

別の方法でClaude CodeにRunway Devを設定していた場合は、エージェントが二重に読み込まないように、先にその設定を削除してください。

プラグインは、Claude専用のMCPエンドポイントに接続します。このエンドポイントでは新しいキャラクターを作成できません。Runway Devアカウントで作成してください。

Claude ChatとCoworkでは、プラグインディレクトリからRunway Devをインストールしてスキルを追加し、続いてRunway Dev MCPをコネクタとして追加します。[Runway Devに接続する](/guides/mcp#claude-desktop)をご覧ください。

## その他のエージェント {#other-agents}

MCPとAgent Skillsに対応していて、プラグインには対応していないエージェントでは、同じ2つを別々に設定できます。

1. Runway Dev MCPに接続します。サーバーURLは`https://dev.runwayml.com/mcp`です。各クライアントの設定は[Runway Devに接続する](/guides/mcp)にあります。

2. スキルをインストールします。`<agent>`は、`gemini-cli`や`github-copilot`など、[対応エージェント](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)の一覧にある名前に置き換えてください。

::sample install-the-coding-agent-plugin--other-agents

これにより、すべての統合に必要な`runway-dev-setup`と`runway-dev`、およびモデルのエンドポイント用の`runway-dev-models`がインストールされます。Model Router、キャラクター、レシピ、ワークフローで構築するには、`--skill runway-dev-characters`のように、対応するスキルも追加してください。

## スキル {#skills}

プラグインには7つのスキルがすべて含まれています。スキルを個別にインストールする場合は、必ず`runway-dev-setup`と`runway-dev`を含め、構築するものに応じてスキルを追加してください。

| スキル | 対象となる内容 |
| - | - |
| `runway-dev-setup` | Runway Devのアカウントとプロジェクトの接続 |
| `runway-dev` | すべての統合に共通する、最新のドキュメント、認証情報、SDK、エラー |
| `runway-dev-models` | 動画、画像、音声のモデルエンドポイント |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | キャラクターとリアルタイムセッション |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | 公開済みのワークフロー |

`npx skills add`は現在のプロジェクトにインストールします。すべてのプロジェクトにインストールするには、`-g`を付けます。

> [!WARNING] 注意
> スキルのインストール方法は、1つだけにしてください。プラグインをインストールした場合は、`npx skills add`を実行しないでください。エージェントに各スキルが2つずつ入ってしまいます。

## インストールした後 {#after-you-install}

まだサインインしていない場合、エージェントがRunway Devを初めて使うときに、ブラウザでRunway Devアカウントにサインインするよう求められます。サインインは自分で完了し、自動化をエージェントに依頼しないでください。アカウントがまだない場合は、[作成](/sign-up)してください。

接続を確認するには、どのRunway Devアカウントに接続しているかをエージェントに尋ねます。続いて、最初のタスクを試しましょう。

* 「このアプリに動画生成を統合するのを手伝ってください。」
* 「失敗したRunwayのタスクの調査を手伝ってください。」
* 「低コストのモデルを優先するようにModel Routerを設定してください。」

アプリは、Runway Devアカウントで作成し、`RUNWAYML_API_SECRET`としてサーバーに保存したRunwayのAPIキーを使って、独自にAPIを呼び出します。プラグインやMCPの設定にキーを入れないでください。[アカウントを作成する](/guides/setup)をご覧ください。
