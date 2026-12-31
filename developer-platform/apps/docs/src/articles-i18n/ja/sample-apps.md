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

::sample start-from-a-characters-template--without-react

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

## その他のアプリ {#other-apps}

画像や動画を作るアプリです。

- [Webアプリ：ヘアスタイルの変身](https://github.com/runwayml/hair-makeover-api-demo)
- [Chrome拡張機能：どの画像からでも動画を生成](https://github.com/runwayml/chrome-extension-tutorial)
- [Chrome拡張機能：バーチャル試着](https://github.com/runwayml/try-on-chrome-extension)
- [Figmaプラグイン：画像と動画の生成](https://github.com/runwayml/figma-plugin)

## 実行する前に {#before-you-run-one}

1. [APIキー](/console/keys)をアプリの`.env`ファイルに保存し、このファイルはGitに入れないでください。
2. [クレジット](/console/billing)を追加します。テスト中の通話にも、すべて料金がかかります。
3. アプリを公開する前に、通話を始められる人を確認する処理を入れます。

## サンプルを実行する {#run-a-sample}

各ページのサンプルを、`.env`と同じフォルダに`image`という名前で、言語に合った拡張子を付けて保存します。それから実行します。

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

PythonでHTTPを直接使う場合は、`httpx`をインストールします。

::sample install--python-httpx

## 自分で作る {#build-your-own}

- Express、Koa、Socket.IOを使って[Webサーバーで結果を待つ](/api-details/sdks)。
- [既存のアプリに通話を追加する](/characters/integration)。
- [コーディングアシスタントに頼んで](/guides/ai-tools)最初のバージョンを書いてもらう。
