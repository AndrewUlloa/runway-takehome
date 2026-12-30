---
outdated: true
title: ElevenLabs Agents
summary: ElevenLabsのエージェントをそのまま使えます。Runwayが、その言葉を話す顔を加えます。
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: 代わりにLiveKitのエージェントを使う
  - /characters/create-your-own: 先にキャラクターを作る
---

## それぞれの役割 {#who-does-what}

ElevenLabsが聞き取り、話す内容を決め、音声を作ります。Runwayは、音声に合わせてキャラクターを描画します。ブラウザが通信するのはRunwayだけです。

## 始める前に {#before-you-start}

- [RunwayのAPIキー](/console/keys)
- キーと同じプロジェクトにある[自分のキャラクター](/characters/create-your-own)
- エージェントを読み取れるElevenLabsのAPIキー
- **Advanced**で入力音声を**PCM 16000Hz**に設定したElevenLabsのエージェント

次の値をサーバーに設定します。

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!WARNING] キーは2つともサーバーに置いてください
> ブラウザにはどちらも必要ありません。

## パッケージをインストールする {#install-the-packages}

::sample install-the-characters-packages--elevenlabs

## サーバーのルートを追加する {#add-the-server-route}

`createElevenLabsSession`は、署名付きリンクをElevenLabsから取得し、Runwayのセッションを作成して、準備ができるまで待ちます。

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

`personality`、`startScript`、`tools`は送らないでください。これらはElevenLabsのエージェントが決めるため、送るとリクエストが失敗します。

## 通話を表示する {#show-the-call}

ルートが返した内容を`AvatarCall`に渡します。

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

通話を始めて、話しかけてみましょう。エージェントが答え、キャラクターの口がそれに合わせて動きます。

キャラクターが通話に参加している間は料金がかかるので、相手が離れたら通話を終了してください。

## うまく動かない場合 {#if-it-doesnt-work}

| | |
| --- | --- |
| `404`、アバターが見つからない | キャラクターとキーが別のプロジェクトのもの |
| `401` | [APIキー](/console/keys)でキーを確認する |
| セッションが`NOT_READY`のまま | 終了してもう一度試す |
| キャラクターの声が出ない | エージェントの入力音声をPCM 16000Hzに設定する |
| `personality`を使えない | リクエストから`personality`、`startScript`、`tools`を外す |
| ElevenLabsがリンクを拒否する | ElevenLabsのキー、エージェントのID、キーの権限を確認する |
