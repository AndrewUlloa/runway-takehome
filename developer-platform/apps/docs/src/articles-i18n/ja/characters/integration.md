---
outdated: true
title: アプリに組み込む
summary: 自分のアプリにキャラクターを組み込みます。サーバーが通話を始め、ブラウザが参加します。
type: guide
updated: 2026-12-30
related:
  - /characters/screens: キャラクターにカメラや画面を見せる
  - /characters/tools: キャラクターに操作をさせる
  - /characters/troubleshooting: うまく動かない通話を直す
---

## 全体の仕組み {#how-the-parts-fit}

```states
# ブラウザ
依頼: ユーザーが通話を始める
# あなたのサーバー
作成: キーを使ってセッションを作る
待機: 準備ができるまで確認する
接続: 通話の情報を一度だけ取得する
# 通話
参加: ブラウザが接続し、会話が始まる
```

キーはサーバーに置いたままです。ブラウザが受け取るのは、1回の通話だけに使える情報です。

> [!WARNING] キーはサーバーに置いてください
> キーがブラウザや公開リポジトリに出てしまったら、すぐに[交換](/guides/api-keys)してください。

## パッケージをインストールする {#install-the-packages}

::sample install-the-characters-packages--react

サーバーで、`RUNWAYML_API_SECRET`に[APIキー](/console/keys)を設定します。

## サーバーのルートを追加する {#add-the-server-route}

このルートは、セッションを作成し、準備ができるまで待ち、ブラウザに必要な情報を返します。Next.js用ですが、同じ手順はどのサーバーでも使えます。

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

公開する前に、誰からのリクエストかを確認する処理を入れてください。確認がないと、ルートを見つけた人なら誰でも、あなたの負担で通話を始められます。

セッションのIDを自分の記録に保存します。あとで[通話の内容を読む](/characters/concepts#read-a-call-afterwards)ときに必要です。

## 通話を表示する {#show-the-call}

`AvatarCall`が、接続と通話画面の表示をすべて行います。

::sample add-a-character-to-a-next-js-app--app-page-tsx

`customer-service`を、[自分のキャラクター](/characters/create-your-own)のIDに置き換えます。

### 画面を共有できるようにする {#let-people-share-their-screen}

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

ほかの方法は[カメラと画面](/characters/screens)にあります。

### 自分でデザインする {#design-it-yourself}

ボタンやレイアウトを自分で作りたい場合は`AvatarSession`を使います。`useAvatarSession`で通話の状態がわかり、`useLocalMedia`でマイクとカメラをオン・オフできます。

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

## Reactを使わない場合 {#without-react}

代わりにコアパッケージをインストールします。Svelte、Vue、通常のページで使えます。

::sample install-the-characters-packages--without-react

サーバーのルートは同じです。ブラウザでは、`streamTo`が通話に参加し、video要素にキャラクターを表示します。

::sample add-a-character-without-react--main-ts

先に接続し、あとでvideo要素を選ぶには、認証情報を渡して`connect`を呼び出し、次にセッションの`streamTo`を呼び出します。

## ブラウザ {#browsers}

| | |
| --- | --- |
| Chrome | 74以降 |
| Edge | 79以降 |
| Firefox | 78以降 |
| Safari | 14.1以降 |

マイクの許可が必要です。カメラの許可が必要なのは、カメラを使う場合だけです。
