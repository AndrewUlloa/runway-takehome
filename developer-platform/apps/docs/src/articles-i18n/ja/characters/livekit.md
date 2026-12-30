---
title: LiveKit Agents
summary: Runway Charactersを、独自のLiveKit Agentのビジュアルレイヤーとして使えます。会話のパイプライン（STT、LLM、TTS）は自分で管理し、Runwayがリップシンクしたアバターの映像を提供します。
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: 代わりにElevenLabsのエージェントを使う
  - /characters/integration: 会話をRunwayに任せる
---

Runway Charactersと[LiveKit Agents](https://docs.livekit.io/agents/)を組み合わせると、パイプライン全体を自分で制御しながら、完全にカスタムの会話体験を構築できます。音声認識、言語モデル、テキスト読み上げはエージェントが担当します。Runwayはビジュアルレイヤーとして、音声を受け取り、アバターの映像を出力します。

## 始める前に {#before-you-start}

必要なもの：

* [Runway APIキー](/console/keys)
* [LiveKit Cloud](https://cloud.livekit.io)のプロジェクト（またはセルフホストのLiveKitサーバー）
* [Google Gemini APIキー](https://ai.google.dev/gemini-api/docs/api-key)（または別のLLM/TTSプロバイダー）
* プリセットID（`cat-character`など）、または[開発者ポータル](/console/keys)のカスタムアバターID

## ガイド {#guide}

### 1. プラグインをインストールする {#1-install-the-plugin}

::sample install-the-characters-packages--livekit-python

::sample install-the-characters-packages--livekit-node-js

`.env`ファイルに次を設定します。

::sample settings-for-the-characters-integrations--livekit-env

### 2. エージェントにAvatarSessionを追加する {#2-add-avatarsession-to-your-agent}

::sample use-a-character-in-a-livekit-agent--agent-worker-py

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

[開発者ポータル](/console/keys)のカスタムキャラクターを使うには、`preset_id` / `presetId`の代わりに`avatar_id` / `avatarId`を使います。

> [!NOTE] 注記
> アバターの発話はエージェントのTTSが決めるため、Runwayのキャラクターに設定した声や性格は使われません。Runwayは合成済みの音声を受け取り、キャラクターの口の動きを合わせます。

`AvatarSession`のすべてのパラメータは、[LiveKitのRunwayプラグインガイド](https://docs.livekit.io/agents/models/avatar/plugins/runway/)をご覧ください。

### 3. テストする {#3-test-it}

[LiveKit Agents Playground](https://docs.livekit.io/agents/start/playground/)を開くと、フロントエンドを構築せずにエージェントをプレビューできます。会話を始め、エージェントの音声とともにアバターの映像トラックが表示されることを確認してください。

## セッションは速やかに終了する {#end-sessions-promptly}

Runwayのリアルタイムのキャラクターセッションは、Runwayのアバターワーカーが動作している間、課金されます。プラグインは、LiveKitジョブの通常の終了時にRunwayのリアルタイムセッションをキャンセルします。そのため、ユーザーの退出時、エージェントの切断時、アプリによる会話の終了時に、エージェントの終了処理が必ず実行されるようにしてください。

セッションの長さを制限するには、`AvatarSession`のコンストラクターで`max_duration` / `maxDuration`（秒）を設定します。後処理の前にジョブが強制終了された場合、Runwayのセッションはこの上限まで続くことがあります。

## 起動エラーを処理する {#handle-startup-errors}

Runwayプロジェクトのクレジットが不足している場合やセッションのリクエストが無効な場合などは、キャラクターがLiveKitのルームに参加する前に`AvatarSession.start()`が失敗することがあります。ユーザーがアバターの映像トラックをいつまでも待つことがないよう、エージェントで起動エラーを捕捉し、アプリケーションレベルのメッセージをフロントエンドに送ってください。

```python Python
try:
    await avatar.start(session, room=ctx.room)
except Exception as exc:
    print(f"failed to start Runway avatar: {exc}")
    raise
```

```ts Node
try {
  await avatar.start(session, ctx.room);
} catch (error) {
  console.error('failed to start Runway avatar', error);
  throw error;
}
```

## 詳しく見る {#learn-more}

- [LiveKitのRunwayプラグインガイド](https://docs.livekit.io/agents/models/avatar/plugins/runway/)：Runway Charactersプラグインの、LiveKitによる統合ガイド。
- [LiveKit Agentsのドキュメント](https://docs.livekit.io/agents/)：LiveKit Agentsフレームワークの完全なリファレンス。モデル、プラグイン、ルーム管理、デプロイを扱います。
- [Agents Playground](https://docs.livekit.io/agents/start/playground/)：フロントエンドを構築せずに、ブラウザでエージェントをテストできます。
- [Pythonプラグインのソース](https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-runway)：livekit/agentsモノレポのlivekit-plugins-runway。
- [Nodeプラグインのソース](https://github.com/livekit/agents-js/tree/main/plugins/runway)：livekit/agents-jsモノレポの@livekit/agents-plugin-runway。
- [ElevenLabs Agents](/characters/elevenlabs)：LiveKitエージェントの代わりに、独自のElevenLabsエージェントを利用します。
