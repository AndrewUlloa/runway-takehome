---
outdated: true
title: サーバーツール
summary: キャラクターがあなたのサーバーで情報を調べ、その答えを話せるようにします。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: ページだけを変えればよいとき
  - /characters/tools/reference: 上限と解決方法
---

## セッションと一緒にツールを送る {#send-the-tool-with-the-session}

::sample session-with-tools

## サーバーで答える {#answer-on-your-server}

`@runwayml/avatars-node-rpc`をインストールします。通話に参加し、キャラクターがツールを使うたびに関数を実行します。

```sh ターミナル
npm install @runwayml/avatars-node-rpc
```

::sample answer-a-character-s-server-tools--server-tools-ts

セッションが`READY`または`RUNNING`のときに開始します。次に通話を始め、注文がどこにあるか聞いてみましょう。キャラクターが、関数から返された内容を話します。

> [!WARNING] 求められた内容を確認してください
> 値は会話から取り出されるので、外部からの入力と同じように扱ってください。注文の情報を返す前に、相手が見てよいものか確認します。

## 制限時間を設定する {#set-the-time-limit}

キャラクターは4秒間、答えを待ちます。`timeoutSeconds`は1〜8に設定できます。

::sample session-with-weather-tool

関数にそれ以上かかると、答えがないまま通話が続きます。時間のかかる検索では、通話の前にデータを取得するか、コピーを用意しておきます。

## 問題が起きたとき {#when-something-goes-wrong}

| | |
| --- | --- |
| 関数がエラーを返す | キャラクターにメッセージが伝わるので、相手にそのまま言える内容にします |
| サーバーが通話から抜ける | ツールが答えなくなり、時間切れになります。`onDisconnected`で通知されます。 |
| 2つ目のサーバーが参加しようとする | 拒否されます。1つのセッションに参加できるサーバーは1つです。 |

## クライアントツールも使う {#use-client-tools-too}

両方の種類を同じ`tools`リストに入れます。クライアントツールはブラウザで受け取り、サーバーツールにはここで答えます。[このファイル](/characters/tools/client-tools#send-them-with-the-session)の最後のバージョンに例があります。
