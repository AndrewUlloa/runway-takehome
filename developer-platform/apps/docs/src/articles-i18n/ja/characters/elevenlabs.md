---
title: ElevenLabs Agents
summary: Runway CharactersをElevenLabsエージェントのビジュアルレイヤーとして使えます。STT、LLM、TTSはElevenLabsで管理し、Runwayがリップシンクしたキャラクターの映像を描画します。
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: 代わりにLiveKitのエージェントを使う
  - /characters/create-your-own: 先にキャラクターを作る
---

すでに[ElevenLabsエージェント](https://elevenlabs.io/docs/eleven-agents/overview)があり、カスタムキャラクターに話させたい場合は、Runway Charactersを組み合わせて使えます。音声認識、推論、テキスト読み上げはElevenLabsが担当します。RunwayはWebRTC経由でその音声にキャラクターの口の動きを合わせ、セッションで独自の会話モデルは実行しません。

## 始める前に {#before-you-start}

必要なもの：

* [Runway APIキー](/console/keys)
* APIキーが所有し、使用できる状態の**カスタムキャラクター**
* ElevenAgentsの読み取り権限を持つ[ElevenLabs APIキー](https://elevenlabs.io/app/settings/api-keys)
* **Advanced → User input audio format → PCM 16000Hz**を設定した[ElevenLabsエージェント](https://elevenlabs.io/app/agents/agents)

サーバー側で次の環境変数を設定します（完全な`.env.example`は[Next.jsのサンプル](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs)をご覧ください）。

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!NOTE] サーバー側のみ
> Runway APIシークレットとElevenLabs APIキーはサーバーで管理してください。ブラウザではWebRTCのためにCharacters SDKのみを使います。ElevenLabs SDKは不要で、署名付きWebSocket URLがクライアントに渡ることはありません。

## ガイド {#guide}

### 1. Characters SDKをインストールする {#1-install-the-characters-sdk}

::sample install-the-characters-packages--elevenlabs

`createElevenLabsSession`などのサーバー用ヘルパーは`@runwayml/avatars/api`にあります。Reactパッケージからも再エクスポートされていますが、APIルートではコアパッケージからインポートしてください。

### 2. サーバールートを作成する {#2-create-a-server-route}

`@runwayml/avatars/api`の`createElevenLabsSession`は、[ElevenLabsの署名付きURL](https://elevenlabs.io/docs/eleven-agents/customization/authentication)を取得し、`integration: { type: "elevenlabs", signedUrl }`でRunwayのセッションを作成して、`READY`になるまでポーリングします。その後、`AvatarCall`に渡す`sessionId`、`sessionKey`、`avatarId`、`baseUrl`を返します。

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Reactパッケージのみに依存している場合は、`@runwayml/avatars-react/api`からもエクスポートされています。

> [!NOTE] セッション作成時の制約
> キーでアクセスできるカスタムの`avatarId`を使ってください。会話の設定はElevenLabsエージェントが管理するため、`personality`、`startScript`、`tools`は渡さないでください。

SDKを使わない場合は、同じ3つの手順を手動で行います。署名付きURLを取得し、セッションを作成し、準備が整うまでポーリングします。セッションのライフサイクルのパターンは[統合を構築する](/characters/integration)をご覧ください。

### 3. クライアントから接続する {#3-connect-from-the-client}

接続ルートから返されたJSONを`AvatarCall`に渡します。

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

`createElevenLabsSession`は`avatarId`と`baseUrl`をそのまま返すため、これらのフィールドを作り直さずにサーバーのレスポンスを転送できます。

### 4. テストする {#4-test-it}

接続ルートを呼び出し、ElevenLabsエージェントが応答している間にキャラクターの映像が表示されることを確認します。マイクの音声はRunway → ワーカー → ElevenLabsの順に送られ、戻ってくるエージェントの音声でリップシンクが行われます。

完全に動作するアプリ：[Next.js + ElevenLabsのサンプル](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs)。

## セッションは速やかに終了する {#end-sessions-promptly}

Runwayのリアルタイムのキャラクターセッションは、キャラクターワーカーが動作している間、課金されます。セッションが動作したままにならないように、`AvatarCall`の`onEnd`で通話を終了し、接続ルートでエラーを処理してください。

## トラブルシューティング {#troubleshooting}

| 症状 | 直し方 |
| - | - |
| `404 Could not find Avatar` | 同じAPIキーに属するキャラクターIDを使ってください（[カスタムアバター](/characters/create-your-own)を参照） |
| `401`、または無効なAPIキー | [開発者ポータル](/console/keys)でRunway APIキーを確認してください |
| セッションが`NOT_READY`のまま進まない | 再試行し、環境にElevenLabs統合がデプロイされていることを確認してください |
| エージェントが話さない / 音声が出ない | ElevenLabsエージェントの入力形式を**PCM 16000Hz**に設定してください |
| `personality… cannot be used with integration` | セッション作成リクエストから`personality`、`startScript`、`tools`を削除してください |
| ElevenLabsの署名付きURLの取得に失敗する | `xi-api-key`、エージェントID、ElevenAgentsの読み取り権限を確認してください |

Characters SDKの一般的なデバッグについては、[トラブルシューティング](/characters/troubleshooting)をご覧ください。

## 詳しく見る {#learn-more}

- [Next.js + ElevenLabsのサンプル](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs)：createElevenLabsSessionとAvatarCallを使った、完全に動作するアプリ。
- [ElevenLabsエージェントの認証](https://elevenlabs.io/docs/eleven-agents/customization/authentication)：ElevenLabsエージェントの署名付きURLと、サーバー側でのAPIキーの扱い。
- [LiveKit Agents](/characters/livekit)：ElevenLabsの代わりに、LiveKit経由で独自のエージェントを利用します。
- [統合を構築する](/characters/integration)：Runwayが管理する標準のセッションと、カスタムReact UIのパターン。
