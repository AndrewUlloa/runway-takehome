---
title: 画面共有とカメラ映像
summary: Webカメラや画面をRunwayのキャラクターと共有すると、キャラクターが映っているものをリアルタイムで見て反応できます。
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 先に通話を設定する
  - /characters/troubleshooting: ブラウザが許可を求めないとき
---

Runway Charactersは、アプリからライブの**Webカメラ**映像や**画面共有**を受け取れます。キャラクターはセッション経由でその映像を見て、映っているものを理解し、Runway Devを通じてリアルタイムで反応します。デモ、個別指導、ゲーム、デザインのフィードバックに便利です。

次の概要では、ユーザーのWebカメラや共有画面を見る機能を含め、Runway Charactersがリアルタイムでどのように動作するかを示します。

::video xr0dtsaqxik Runway Characters — Webカメラと画面共有のデモ

React SDK（`@runwayml/avatars-react`）を使う場合、Webカメラと画面共有は`AvatarCall`、`ControlBar`、関連コンポーネントに組み込まれています。すべてのprops、`useLocalMedia`などのフック、特殊なケースについては、[React SDKのREADMEの**Webcam & screen sharing**](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing)をご覧ください。

## Webカメラと画面共有 {#webcam-and-screen-sharing}

映像を共有すると、視覚的なワークフローが可能になります。机の上の物を識別する、実物のカードでクイズをする（[例](https://x.com/technofantasyy/status/2031124673552097412)）、プレイ中にアドバイスをもらう（[例](https://x.com/iamneubert/status/2031160102452081046)）、スライドを順に説明する、デザインツールのレイアウトに感想をもらう、といった使い方ができます。

> [!NOTE] 互換性
> Webカメラと画面共有は、**プリセット**のキャラクターと、**プリセットの声**を使う**カスタム**キャラクターで利用できます。**カスタムの声**を使うカスタムキャラクターは、Webカメラと画面共有に対応していません。

## Webカメラ {#webcam}

標準のUIでは、Webカメラは既定でオンです。`video` propで、セッションの接続時にカメラを開始するかどうかを制御します。`<UserVideo>`は、自分の映像のプレビューを表示します。

```tsx Webカメラをオンにする（標準のレイアウト）
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <UserVideo />
  <ControlBar />
</AvatarCall>
```

カメラ映像を送らずに参加するには、`video={false}`を設定します。

```tsx 接続時にWebカメラをオフにする
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect" video={false} />
```

## 画面共有 {#screen-sharing}

`ControlBar`に`showScreenShare`を渡すと、ユーザーは組み込みの操作ボタンから共有を開始できます。`<ScreenShareVideo>`を追加すると、共有中のコンテンツをレイアウトに表示できます。

```tsx 画面共有の操作ボタンとプレビュー
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <ScreenShareVideo />
  <ControlBar showScreenShare />
</AvatarCall>
```

共有中は、標準の`ControlBar`に、すぐに停止できる**Stop**ボタン付きのバナーが表示されます。

### セッションの接続前に共有を始める {#start-sharing-before-the-session-connects}

通話が接続される**前に**ブラウザの画面共有の許可を求める場合は、先に`MediaStream`を取得し、`initialScreenStream`として渡します。

::sample choose-what-the-call-shows--components-screensharecall-tsx

セッション中にカメラ、マイク、画面共有をプログラムで切り替えるには、`useLocalMedia`フックを使います。説明は[同じREADMEの節](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing)にあります。

## 次のステップ {#next-steps}

- [統合を構築する](/characters/integration)：セッションの作成、サーバールート、実際のアプリへのAvatarCallの組み込み。
- [GitHubのReact SDK](https://github.com/runwayml/avatars-sdk-react)：@runwayml/avatars-reactのサンプル、フックのリファレンス、変更履歴。
