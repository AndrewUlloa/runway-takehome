---
outdated: true
title: カメラと画面
summary: キャラクターに相手のカメラや画面を見せ、そこにあるものについて話せるようにします。
type: guide
updated: 2026-12-30
related:
  - /characters/integration: 先に通話を設定する
  - /characters/troubleshooting: ブラウザが許可を求めないとき
---

## 使いみち {#what-you-can-use-it-for}

アプリの操作を手伝う、デザインに意見を言う、スライドを一緒に見る、テーブルのカードでゲームをするなど、さまざまに使えます。

> [!NOTE] 先に声を確認してください
> この機能は、すぐに使える声でのみ動作します。[カスタムボイス](/characters/custom-voice)のキャラクターは、カメラも画面も見られません。

## 通話に表示するものを選ぶ {#choose-what-the-call-shows}

相手が許可すると、カメラがオンの状態で通話が始まります。オフのままにするには、`video`を`false`にします。`showScreenShare`を追加すると、画面を共有するボタンが表示されます。

::sample choose-what-the-call-shows--components-calls-tsx

| | |
| --- | --- |
| `AvatarVideo` | キャラクター |
| `UserVideo` | 相手自身のカメラ |
| `ScreenShareVideo` | 共有している画面 |
| `ControlBar` | 操作ボタン。共有をすぐに止めるボタンもあります |

## 通話の前に画面共有を求める {#ask-for-the-screen-before-the-call}

ブラウザは、画面を共有する前に許可を求めます。これを先に済ませるには、自分で画面を取得し、`initialScreenStream`として渡します。

::sample choose-what-the-call-shows--components-screensharecall-tsx

相手が断ると、ブラウザはエラーを返します。それを処理し、画面なしの通話を提案しましょう。

## 自分のボタンを追加する {#add-your-own-buttons}

`useLocalMedia`を使うと、自分のボタンでマイク、カメラ、画面をオン・オフできます。[アプリに組み込む](/characters/integration#design-it-yourself)に例があります。
