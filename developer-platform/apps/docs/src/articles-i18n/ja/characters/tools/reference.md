---
title: リファレンス
summary: 上限、Conversations APIで取得するツール呼び出しの履歴、トラブルシューティング。
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 毎回うまく動くツールを書く
  - /characters/troubleshooting: 通話の問題を直す
---

## 上限 {#limits}

| リソース | 上限 |
| - | - |
| セッションあたりのツール数 | 20 |
| ツールあたりのパラメータ数 | 20 |
| ツール名の長さ | 1～64文字 |
| ツール名のパターン | `^[a-zA-Z_][a-zA-Z0-9_]*$` |
| ツール名 | セッション内で重複しないこと |
| 説明の長さ | 1～1024文字 |
| 文字列パラメータあたりのenum値の数 | 20 |
| enum値の長さ | 64文字 |
| オブジェクトあたりの入れ子プロパティ数 | 20 |
| バックエンドRPCのタイムアウト | 1～8秒（既定は4秒） |
| セッションあたりのバックエンドRPCハンドラー数 | 1 |

## ツール呼び出しの履歴を読み取る {#reading-tool-call-history}

セッションの終了後、[Conversations API](/api/list-conversations)からツール呼び出しの履歴を読み取れます。

一覧のエンドポイントでは、各会話に`hasTools`フラグが含まれます。

::sample conversation-list

詳細のエンドポイントには、ツール呼び出しと結果を含む完全なトランスクリプトが含まれます。

```bash ターミナル
curl https://api.dev.runwayml.com/v1/avatar_conversations/conv_123 \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

レスポンスには次の内容が含まれます。

* **`tools`** — セッションに設定されたツール（型、名前、説明）
* **`transcript`** — 各項目に次の内容が含まれることがあります。
  * `toolCalls` — アシスタントのターンでのツール呼び出し：`{ id, name, arguments }`
  * `toolResults` — 返された結果：`{ id, name, result, error, durationMs }`
  * `content` — キャラクターが話さなかった、ツールのみのターンでは`null`になることがあります

ツール呼び出しを含むトランスクリプト項目の例：

::sample tool-call-history

## トラブルシューティング {#troubleshooting}

### ツールが呼び出されない {#tool-not-being-invoked}

説明には、呼び出すきっかけを具体的に書いてください（「ユーザーが…について尋ねたとき」など）。キャラクターの`personality`フィールドに、各ツールを使うタイミングの指示を加えることもできます。

### バックエンドRPCがタイムアウトする {#backend-rpc-timing-out}

既定のタイムアウトは4秒です。ハンドラーが外部のAPIを呼び出す場合は、`timeoutSeconds`（最大8）を増やしてください。常にそれより時間がかかる場合は、事前取得やキャッシュを検討してください。

### バックエンドのハンドラーが接続しない {#backend-handler-not-connecting}

`RUNWAYML_API_SECRET`が正しく設定されていることを確認してください。ハンドラーが接続するには、セッションが`READY`または`RUNNING`のステータスである必要があります。セッションごとに接続できるバックエンドのハンドラーは1つだけです。

### クライアントツールのイベントが届かない {#client-tool-events-not-arriving}

`AvatarCall`、`AvatarProvider`、`AvatarSession`のいずれかのコンポーネントの中で購読していることを確認してください。ブラウザのコンソールで、WebRTCデータチャネルのエラーも確認してください。

### 想定外の引数 {#unexpected-arguments}

`clientTool`でStandard Schema（Zod）の検証を使うと、形式の正しくない引数を実行時に検出できます。バックエンドRPCでは、ハンドラーで`args`を検証し、わかりやすいエラーをスローしてください。
