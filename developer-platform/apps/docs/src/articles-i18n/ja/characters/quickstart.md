---
outdated: true
title: Charactersクイックスタート
summary: 自分のコンピューターでサンプルアプリを実行し、キャラクターとビデオ通話を始めます。
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 自分のキャラクターを使う
  - /characters/integration: 既存のアプリに通話を追加する
---

## 始める前に {#before-you-start}

[Node.js](https://nodejs.org) 18以降、マイクを使えるブラウザ、そして次の2つが必要です。

1. [APIキー](/console/keys)。あとから見ることはできないので、作成時にコピーしてください。
2. [クレジット](/console/billing)。通話の開始に$0.02、その後6秒ごとに$0.02かかります。

## サンプルアプリを実行する {#run-the-sample-app}

::sample start-from-a-characters-template--next-js

最後の行を実行する前に、`.env.example`を`.env`にコピーし、キーを貼り付けます。このファイルはGitに入れないでください。

Reactを使わない場合は、こちらから始めてください。

::sample start-from-a-characters-template--without-react

## 通話を始める {#start-a-call}

1. `http://localhost:3000`を開きます。
2. **Mina**を選びます。
3. ブラウザでマイクの使用を許可し、話しかけます。

Minaが動画の中で声に出して答えます。通話中は料金がかかり続けるので、終わったら通話を終了してください。

## 通話が始まらない場合 {#if-the-call-doesnt-start}

| | |
| --- | --- |
| キーが拒否される | キー全体をもう一度コピーし、[APIキー](/console/keys)で有効なままか確認します。 |
| クレジットがない | [お支払い](/console/billing)で追加し、もう一度試します。 |
| 音が出ない | ブラウザがマイクを使えるか確認します。 |

ほかの答えは[Charactersの問題を解決する](/characters/troubleshooting)にあります。
