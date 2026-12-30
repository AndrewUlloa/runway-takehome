---
title: サンプルアプリ
summary: コピーして実行し、自由に変更できるRunwayの動くアプリです。
type: guide
updated: 2026-12-30
related:
  - /characters/quickstart: 最初のアプリを手順に沿って実行する
  - /guides/quickstart: アプリなしで動画を作る
  - /api-details/sdks: 自分のプロジェクトにSDKをインストールする
---

## 通話から始める {#start-with-a-call}

このアプリは、Webページにキャラクターとのビデオ通話を表示します。

::sample start-from-a-characters-template--next-js

同じコレクションの別のアプリをコピーするには、`nextjs-simple`を下の名前に置き換えます。

## Characters {#characters}

| アプリ | 内容 | 使用技術 |
| --- | --- | --- |
| [nextjs-simple](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) | できるだけ少ないコードでの通話 | Next.js |
| [nextjs-client-events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) | キャラクターが[ページを変える](/characters/tools/client-tools)クイズ | Next.js |
| [nextjs-rpc-weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) | [サーバーに問い合わせる](/characters/tools/server-tools)天気の案内役 | Next.js |
| [nextjs-elevenlabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) | [ElevenLabsのエージェント](/characters/elevenlabs)に付ける顔 | Next.js |
| [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) | フレームワークを使わない通話 | HTMLとExpress |
| [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) | Svelteアプリでの通話 | SvelteKit |
| [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) | [会議に参加する](/characters/video-meeting)キャラクター | 別のリポジトリ |

## 実行する前に {#before-you-run-one}

1. [APIキー](/console/keys)をアプリの`.env`ファイルに保存し、このファイルはGitに入れないでください。
2. [クレジット](/console/billing)を追加します。テスト中の通話にも、すべて料金がかかります。
3. アプリを公開する前に、通話を始められる人を確認する処理を入れます。

## 自分で作る {#build-your-own}

- Express、Koa、Socket.IOを使って[Webサーバーで結果を待つ](/api-details/sdks)。
- [既存のアプリに通話を追加する](/characters/integration)。
- [コーディングアシスタントに頼んで](/guides/ai-tools)最初のバージョンを書いてもらう。
