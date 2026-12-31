---
title: カスタムの声
summary: 声をデザインまたはクローンし、音声生成に使ったりキャラクターに割り当てたりできます。
type: guide
updated: 2026-12-30
related:
  - /guides/audio: 音でできるほかのこと
  - /characters/concepts#voice-configuration: すぐに使える声
  - /policies/usage-rules: 各モデルのルール
---

Voices APIを使うと、テキストプロンプトから声をデザインしたり、音声サンプルから声をクローンしたりできます。準備ができた声は、音声のみの生成に使うことも、アバターに割り当てることもできます。

## 声のデザイン {#voice-design}

求める特徴を説明して声を作成します。プロンプトには、トーン、アクセント、話す速さ、性格などの詳細を含めてください。

::sample design-voice

| パラメータ | 型 | 説明 |
| - | - | - |
| `name` | 文字列 | 声の名前（最大100文字）。 |
| `from.type` | `"text"` | テキストプロンプトによる声のデザインであることを示します。 |
| `from.prompt` | 文字列 | 求める声の特徴の説明。20文字以上である必要があります。 |
| `from.model` | 文字列 | 声のデザインに使うモデル。`eleven_ttv_v3`（最新）または`eleven_multilingual_ttv_v2`を使います。 |

## 声のクローン {#voice-cloning}

音声サンプルから声をクローンします。最良の結果を得るには、背景ノイズが少なく、トーンに変化のあるクリアな録音を使ってください。

::sample clone-voice

音声サンプルの長さは10秒～5分である必要があります。公開HTTPS URLまたはアップロードの`runway://` URI（10MBまで）、あるいは`data:audio/...`のデータURI（5MBまで）を渡せます。

## 声のステータス {#voice-status}

声の作成は非同期で行われます。`create`を呼び出した後、ステータスが`READY`になるまで声をポーリングします。

::sample voice-status

| ステータス | 説明 |
| - | - |
| `PROCESSING` | 声を生成中です。準備が整うまでポーリングしてください。 |
| `READY` | 声の準備ができました。`previewUrl`を利用できます。 |
| `FAILED` | 生成に失敗しました。`failureReason`を確認してください。 |

## カスタムの声で音声を生成する {#generating-speech-with-a-custom-voice}

声が`READY`になったら、そのIDを[テキスト読み上げエンドポイント](/api/text-to-speech)で使えます。カスタムの声は、`eleven_v4`、`eleven_v4_turbo`、`eleven_v3`、`eleven_multilingual_v2`で使えます。

次のリクエスト本文を`POST /v1/text_to_speech`に送ります。例のIDは、Voices APIが返した`id`に置き換えてください。

::sample speech-with-custom-voice

声は、リクエストと同じAPIプロジェクトに属している必要があります。`PROCESSING`の声、失敗した声、削除された声は、音声生成に使えません。

レスポンスにはタスクIDが含まれます。ステータスが`SUCCEEDED`になるまで`GET /v1/tasks/{id}`を取得し、`output`から生成された音声のURLを読み取ります。[タスクのポーリングとSDKヘルパー](/api-details/sdks)をご覧ください。

Seed Audioでは、保存済みの声のIDの代わりに`reference-audio`クリップを使います。音声から音声へのエンドポイントで使えるのは、プリセットの声のみです。

## カスタムの声をアバターに割り当てる {#assigning-a-custom-voice-to-an-avatar}

声の準備ができたら、声の種類を`custom`に設定し、声のIDを指定してアバターに割り当てます。

::sample avatar-set-voice

カスタムの声を使って、新しいアバターを直接作成することもできます。

::sample avatar-with-custom-voice

## 声の一覧を取得する {#listing-voices}

プロジェクトのカスタムの声をすべて取得します。

::sample voice-list

カスタムの声は[開発者ポータル](/console/keys)でも管理できます。利用できるすべてのエンドポイントは[APIリファレンス](/api)をご覧ください。
