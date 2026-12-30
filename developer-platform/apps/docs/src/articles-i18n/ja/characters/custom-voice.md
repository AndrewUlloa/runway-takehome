---
outdated: true
title: カスタムの声
summary: 声を言葉で説明するか、録音からコピーして、読み上げやキャラクターに使います。
type: guide
updated: 2026-12-30
related:
  - /guides/audio: 音でできるほかのこと
  - /characters/concepts#the-voice: すぐに使える声
  - /policies/usage-rules: 各モデルのルール
---

## 声を言葉で説明する {#describe-a-voice}

声の調子、アクセント、速さ、雰囲気など、どう聞こえてほしいかを書きます。20文字以上必要です。

::sample design-voice

```fields
name | string | required | 声の名前。100文字まで。
from.type | string | required | 言葉で説明する声の場合は`text`。
from.prompt | string | required | どのように聞こえてほしいか。
from.model | string | required | 最新の`eleven_ttv_v3`、または`eleven_multilingual_ttv_v2`。
```

## 声をコピーする {#copy-a-voice}

雑音が少なく、話し方に変化のある、1人だけの録音を使います。

::sample clone-voice

| | |
| --- | --- |
| 長さ | 10秒〜5分 |
| Webリンクまたは[アップロードしたファイル](/assets/uploads) | 10 MBまで |
| データURI | 5 MBまで |

> [!WARNING] 先に許可を得てください
> 声をコピーするのは、本人が同意している場合だけにしてください。

## 準備ができるまで待つ {#wait-until-its-ready}

新しい声ができるまで少し時間がかかります。ステータスが`READY`になるまで確認します。

::sample voice-status

| | |
| --- | --- |
| `PROCESSING` | 作成中 |
| `READY` | 使えます。`previewUrl`を再生すると聞けます。 |
| `FAILED` | `failureReason`を読んでから、もう一度試します |

## その声で読み上げを作る {#make-speech-with-it}

::sample speech-with-custom-voice

自分の声は、`eleven_v4`、`eleven_v4_turbo`、`eleven_v3`、`eleven_multilingual_v2`で使えます。声とリクエストは、同じプロジェクトのものである必要があります。

例外が2つあります。音声から音声への変換で使えるのは、すぐに使える声だけです。Seed Audioは、リクエストごとに送る録音から声をコピーするので、声のIDを使いません。

## キャラクターに使う {#give-it-to-a-character}

::sample avatar-set-voice

キャラクターの作成時に声を設定することもできます。

::sample avatar-with-custom-voice

> [!NOTE] カメラと画面は使えません
> カスタムボイスのキャラクターは、相手の[カメラや画面](/characters/screens)を見られません。

## すべての声を見る {#see-all-your-voices}

::sample voice-list
