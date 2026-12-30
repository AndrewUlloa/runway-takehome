---
title: AIツールで開発する
summary: コーディングエージェントに最新のドキュメントを渡して、正しく動くリクエストを書かせましょう。
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Codex、Cursor、Grok Bot、Claude Codeを1回のインストールで
  - /guides/mcp: エージェントを自分のアカウントに接続
---

## 接続方法を選ぶ {#choose-how-to-connect}

| | |
| --- | --- |
| [プラグイン](/guides/plugin) | いちばん早い始め方です。アカウントに接続し、APIの使い方をエージェントに教えます。 |
| [MCP](/guides/mcp) | プラグインに対応していないエージェント向けです。アカウントへの接続だけを行います。 |
| [llms.txt](/llms.txt) | 読むことしかできないアシスタント向けです。全ページをテキスト形式で一覧にしています。 |

## アシスタントに1ページだけ渡す {#give-an-assistant-one-page}

どのページにも**LLM用にコピー**ボタンがあり、サンプルを含むページ全体をMarkdownでコピーできます。`/guides/quickstart.md`のように、ページのアドレスの末尾に`.md`を付けることもできます。

## 的確に頼む {#ask-for-the-right-thing}

モデル、エンドポイント、使っている言語を伝えます。例：

- 「このNext.jsアプリに、Gen-4.5で画像から動画を作る機能を追加して。キーはサーバー側の`RUNWAYML_API_SECRET`から読み取って。」
- 「このタスクは`ASSET.INVALID`で失敗した。送っている画像が入力の上限に合っているか確認して。」
- 「5秒のクリップ10本の料金を、Gen-4.5とSeedance 2.5で比べて。」

## キーを安全に保つ {#keep-your-key-safe}

キーをチャット、プラグイン、MCPの設定に貼り付けないでください。アプリはサーバー上の`RUNWAYML_API_SECRET`からキーを読み取ります。プラグインとMCPは、代わりにブラウザでサインインします。
