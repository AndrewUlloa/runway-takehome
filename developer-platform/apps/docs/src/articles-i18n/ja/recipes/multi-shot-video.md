---
outdated: true
title: Multi-Shot Video
summary: 物語または自分のショットリストから、ショットが切り替わる1本の動画を作ります。
type: recipe
updated: 2026-12-30
related:
  - /guides/video: 1つのショットで動画を作る
  - /recipes/product-ad: 商品写真から広告を作る
  - /workflows: より長いパイプラインを組む
---

```facts
料金: 1秒あたり$0.13または$0.17
作れるもの: 動画1本
送るもの: 物語またはショットリスト
バージョン: `2026-06`
```

::playground

## できあがるもの {#what-you-get}

複数のショットからなる5秒、10秒、15秒の動画です。誰がショットを考えるかは`mode`で決まります。

| | |
| --- | --- |
| `auto` | 物語を書くと、レシピがショットに分けます。 |
| `custom` | 3〜5個のショットを書きます。レシピがそれぞれを整え、順番はそのまま保ちます。 |

## 入力を選ぶ {#choose-your-inputs}

```fields
mode | string | required | `auto`または`custom`。
version | string | required | `2026-06`または`unsafe-latest`。
prompt | string | optional | 物語。2,500文字まで。`auto`では必須です。
shots | array | optional | 3〜5個のショット。`custom`では必須です。それぞれに、3〜512文字の`prompt`と`duration`を付けます。
firstFrame | object | optional | 動画の最初に使う画像。
ratio | string | optional | 720p：`1280:720`、`720:1280`、`960:960`。1080p：`1920:1080`、`1080:1920`、`1440:1440`。省略すると`1280:720`です。
duration | integer | optional | `5`、`10`、`15`秒のいずれか。省略すると10秒です。
audio | boolean | optional | 音を加えます。省略するとオンになります。
```

## 物語から実行する {#run-it-from-a-story}

::sample multi-shot-video

## 自分のショットから実行する {#run-it-from-your-own-shots}

ショットの長さの合計を`duration`と同じにします。

::sample multi-shot-custom

## よりよい結果にする {#get-a-better-result}

- 1つのショットでは1つのことだけを描きます。
- ショット同士がそろうように、商品やスタイルはどのショットでも同じ言葉で書きます。

## 料金 {#what-it-costs}

| サイズ | 1秒ごと | 10秒 |
| --- | --- | --- |
| 720p | 13クレジット | 130クレジット（$1.30） |
| 1080p | 17クレジット | 170クレジット（$1.70） |
