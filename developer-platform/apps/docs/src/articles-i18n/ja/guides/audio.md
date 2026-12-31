---
title: 読み上げ、音楽、効果音を作る
summary: 台本を読み上げに、説明を音楽に、無音のクリップを音付きのクリップにします。
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 自分の声を使う
  - /guides/pricing: 文字、秒、曲ごとの料金
  - /assets/inputs: 使える音声形式
---

## 台本を読み上げる {#read-a-script-aloud}

`presetId`で声を選びます。Eleven v3とv4のモデルでは、`[laughs]`や`[whispers]`のような指示を角かっこで加えられます。

::sample text-to-speech

[自分でデザインまたはクローンした声](/characters/custom-voice)も使えます。

## 音楽を作る {#make-music}

曲を説明し、長さを秒で指定します。`instrumental`を`true`にすると、ボーカルが入りません。

::sample text-to-music

## 効果音を作る {#make-a-sound-effect}

::sample sound-effect

`loop`を使うと、終わりが始まりに自然につながります。

## 動画に音を付ける {#add-sound-to-a-video}

Mireloがクリップを見て、それに合う音を作ります。得られるのは音声だけで、新しい動画ではありません。

::sample video-to-audio

## 声を変える {#change-a-voice}

言葉と感情はそのままに、声だけを入れ替えます。

::sample speech-to-speech

動画の音声にも使えます。

::sample speech-to-speech-video

## 音声を翻訳する {#translate-speech}

言語は`targetLang`で指定します。

::sample voice-dubbing

## 背景の雑音を取り除く {#remove-background-noise}

::sample voice-isolation

## 録音を分解する {#pull-a-recording-apart}

変えたい部分や取り出したい部分を説明します。公式SDKにはまだこのメソッドがないため、サンプルではリクエストを直接送っています。

::sample audio-to-audio
