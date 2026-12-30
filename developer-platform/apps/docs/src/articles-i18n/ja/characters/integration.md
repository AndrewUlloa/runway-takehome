---
title: 統合を構築する
summary: サーバー側のセッション管理とReactコンポーネントを使って、Runwayのアバターをアプリケーションに組み込む方法を説明します。
type: guide
updated: 2026-12-30
related:
  - /characters/screens: キャラクターにカメラや画面を見せる
  - /characters/tools: キャラクターに操作をさせる
  - /characters/troubleshooting: うまく動かない通話を直す
---

このガイドでは、Next.js App Routerを使って完全なアバター統合を構築する手順を説明します。ほかのReactフレームワークでも同じパターンを使えます。

> [!NOTE] APIキーを安全に保管する
> `RUNWAYML_API_SECRET`は、決してクライアントに公開しないでください。セッションは必ずサーバー側で作成します。キーが漏えいした場合は、すぐに[開発者ポータル](/console/keys)でローテーションしてください。

## アーキテクチャの概要 {#architecture-overview}

APIキーを安全に保つため、アバターセッションにはサーバーコンポーネントが必要です。Runway APIシークレットがクライアントに渡ることはありません。

```text アーキテクチャ
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     Client      │         │   Your Server   │         │   Runway API    │
│  (React App)    │         │   (Next.js)     │         │                 │
└────────┬────────┘         └────────┬────────┘         └────────┬────────┘
         │                           │                           │
         │  1. Request Session       │                           │
         │  POST /api/avatar/session │                           │
         │ ─────────────────────────►│                           │
         │                           │                           │
         │                           │  2. Create Session        │
         │                           │  POST /v1/realtime_sessions
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  3. Poll until ready      │
         │                           │  GET /v1/realtime_sessions/:id
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  4. Consume credentials   │
         │                           │  POST /v1/realtime_sessions/:id/consume
         │                           │ ─────────────────────────►│
         │                           │                           │
         │  5. Return credentials    │◄───────────────────────── │
         │◄───────────────────────── │                           │
         │                           │                           │
         │  6. WebRTC connection     │                           │
         │ ─────────────────────────────────────────────────────►│
         │                           │                           │
```

## インストール {#installation}

RunwayのサーバーSDKとReactクライアントをインストールします。

::sample install-the-characters-packages--react

`@runwayml/avatars-react`には、フレームワークに依存しないコア（`@runwayml/avatars`）が自動的に含まれます。

## サーバーのセットアップ {#server-setup}

セッションの作成を処理するAPIルートを作成します。このエンドポイントは、クライアントからアバターIDを受け取り、Runwayでセッションを作成し、準備が整うまでポーリングして、認証情報を取得し、クライアントに返します。

クライアントは、省略可能な`personality`と`startScript`を渡して、このセッションの[アバターの既定値を上書きする](/characters/concepts#per-call-overrides)こともできます。通話相手の名前など、ユーザー固有のコンテキストを加える場合に便利です。

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

> [!NOTE] セッションIDを保存する
> `client.realtimeSessions.create()`が返す`sessionId`は、その通話の`conversationId`にもなります。後で`GET /v1/avatars/{id}/conversations/{conversationId}`から`transcript`や`recordingUrl`を取得する場合は、独自の通話記録と一緒に保存してください。

APIキーを環境変数に設定します。

```bash .env.local
# .env.local
RUNWAYML_API_SECRET=your_api_key_here
```

## クライアントの統合 {#client-integration}

### シンプル：AvatarCall {#simple-avatarcall}

アバターを追加する最も簡単な方法は、`AvatarCall`コンポーネントを使うことです。WebRTC接続を処理し、標準のUIを表示します。

::sample add-a-character-to-a-next-js-app--app-page-tsx

開発者ポータルで作成したカスタムアバターを使うには、`"customer-service"`をアバターIDに置き換えます。

### Webカメラと画面共有 {#webcam-and-screen-sharing}

通話中、アバターは**Webカメラ**や**画面**を視覚的なコンテキストとして利用できます。操作の説明、スライド、カメラに映したものの紹介などに使えます。[`@runwayml/avatars-react`](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md)で有効にします。Webカメラと画面共有は、音声と**同じリアルタイムセッション**（通常のWebRTC通話）に含まれます。

> [!NOTE] カスタムの声
> **カスタムの声**を使うカスタムアバターは、Webカメラと画面共有に対応していません。

標準のコントロールバーを使い、画面共有を有効にした最小限の例です。

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

### 完全カスタム：フック {#fully-custom-hooks}

UIを完全に制御するには、`AvatarSession`とフックを使います。この例では、セッションの状態に`useAvatarSession`、マイクとWebカメラの操作に`useLocalMedia`を使って、カスタムのインターフェースを構築します。

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

**Webcam & Screen Sharing**の節を含む、その他のコンポーネント、フック、サンプルは[React SDKのREADME](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md)をご覧ください。**クライアントツール**（UIのツール呼び出し）と**サーバーツール**（戻り値のあるサーバー側のツール）については、[ツール呼び出し](/characters/tools)をご覧ください。

## 対応ブラウザ {#browser-support}

Avatars SDKは、リアルタイム通信にWebRTCを使います。

| ブラウザ | 最小バージョン |
| - | - |
| Chrome | 74+ |
| Firefox | 78+ |
| Safari | 14.1+ |
| Edge | 79+ |

ユーザーは、確認画面でマイクの使用を許可する必要があります。ユーザーの映像を有効にする場合は、Webカメラへのアクセスも必要です。

### Reactを使っていない場合 {#not-using-react}

ほとんどのチームは（上記の）`@runwayml/avatars-react`を使っています。Svelte、Vue、またはプレーンなHTMLの場合は、`@runwayml/avatars`を使ってください。セッションの流れはこのガイドと同じで（[サーバーのセットアップ](#server-setup)）、Reactは不要です。

::sample install-the-characters-packages--without-react

#### クイックスタート {#quick-start}

サーバールートは同じです。ブラウザでは、`streamTo`が認証情報の取得を呼び出し、LiveKitのルームに参加して、アバターの映像を要素に接続します。

::sample add-a-character-without-react--main-ts

先にUIのないセッションが必要な場合は`connect({ credentials })`を使い、映像の表示先が決まったら`session.streamTo(element)`を呼び出します。

#### 例 {#examples}

* [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) — 単一のHTMLページとExpress
* [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) — Svelteコンポーネントでの`streamTo`

APIの詳細：[`@runwayml/avatars`のREADME](https://github.com/runwayml/avatars-sdk-react/tree/main/packages/core)。
