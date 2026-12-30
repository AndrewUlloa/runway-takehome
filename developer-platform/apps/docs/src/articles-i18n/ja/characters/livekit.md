---
outdated: true
title: LiveKit Agents
summary: LiveKitのエージェントをそのまま使えます。Runwayが、その言葉を話す顔を加えます。
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: 代わりにElevenLabsのエージェントを使う
  - /characters/integration: 会話をRunwayに任せる
---

## それぞれの役割 {#who-does-what}

```states
# あなたのエージェント
聞く: 話し声を文字にする
考える: 話す内容を決める
話す: 音声を作る
# Runway
見せる: 音声に合わせてキャラクターを描画する
```

言葉と声はエージェントが決めるので、Runwayのキャラクターに設定した性格と声は使われません。

## 始める前に {#before-you-start}

[RunwayのAPIキー](/console/keys)、[LiveKit](https://cloud.livekit.io)のプロジェクトまたはサーバー、エージェントが使うモデルのキーが必要です。サンプルではGoogle Geminiを使います。

## プラグインをインストール {#install-the-plugin}

Pythonの場合：

::sample install-the-characters-packages--livekit-python

Node.jsの場合：

::sample install-the-characters-packages--livekit-node-js

次に、`.env`ファイルに以下を書きます。

::sample settings-for-the-characters-integrations--livekit-env

## キャラクターを追加する {#add-the-character}

Pythonの場合：

::sample use-a-character-in-a-livekit-agent--agent-worker-py

Node.jsの場合：

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

自分のキャラクターを使うには、プリセットの代わりに、Pythonでは`avatar_id`、Node.jsでは`avatarId`を送ります。

LiveKitの[Agents Playground](https://docs.livekit.io/agents/start/playground/)で試してみましょう。エージェントの音声の横に、キャラクターの動画が表示されます。

## 始められないときに知らせる {#tell-people-when-it-cant-start}

クレジットが足りないときなど、キャラクターが参加できないことがあります。どちらのサンプルもこのエラーを処理します。同時にページにもメッセージを送り、表示されない動画を待たせないようにしましょう。

## セッションを終了する {#end-the-session}

キャラクターがルームにいる間は料金がかかります。エージェントが正常に終了すると、プラグインがキャラクターを止めます。相手が離れたら、必ず正常に終了するようにしてください。

Pythonでは`max_duration`、Node.jsでは`maxDuration`も設定します。エージェントが突然止まっても、この時間でセッションが終わります。

すべての設定は、LiveKitの[プラグインのガイド](https://docs.livekit.io/agents/models/avatar/plugins/runway/)にあります。
