---
outdated: true
title: ツールのリファレンス
summary: ツールの上限、過去の通話の読み方、ツールが動かないときの対応をまとめています。
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 毎回うまく動くツールを書く
  - /characters/troubleshooting: 通話の問題を直す
---

## 上限 {#limits}

| | |
| --- | --- |
| 1つのセッションのツール数 | 20個。名前はすべて別にします |
| 1つのツールの値の数 | 20 |
| 名前 | 1〜64文字の英数字またはアンダースコア。数字で始めることはできません。 |
| 説明 | 1〜1,024文字 |
| `enum`の選択肢 | 20個。それぞれ64文字まで |
| `object`の中の値の数 | 20 |
| 答えるまでの時間 | 1〜8秒。変更しなければ4秒 |
| 1つのセッションのサーバー数 | 1 |

## 過去の通話を読む {#read-past-calls}

通話のあと、会話には実行されたすべてのツールが残ります。一覧の`hasTools`で、ツールが使われた通話がわかります。

::sample conversation-list

次に[会話を1つ取得](/characters/concepts#read-a-call-afterwards)して、内容をすべて読みます。キャラクターがツールを使った発言は、次のようになります。

::sample tool-call-history

```fields
toolCalls | array | optional | キャラクターが使った各ツールと、送った値。
toolResults | array | optional | 返された内容、エラー、かかった時間。
content | string or null | optional | キャラクターが話した内容。ツールを使っただけの場合はnullです。
```

## ツールが動かないとき {#when-a-tool-doesnt-work}

| | |
| --- | --- |
| 一度も実行されない | いつ使うかを説明に書きます。性格の設定にも一文加えます。 |
| 時間切れになる | `timeoutSeconds`を最大8まで増やすか、通話の前にデータを取得します |
| サーバーが参加できない | `RUNWAYML_API_SECRET`を確認します。セッションが`READY`または`RUNNING`で、ほかのサーバーが参加していないことが条件です。 |
| ページが反応しない | 受け取る処理を`AvatarCall`、`AvatarProvider`、`AvatarSession`のいずれかの中に置きます |
| 値が間違っている | ブラウザではスキーマで、サーバーでは関数の中で確認します |
