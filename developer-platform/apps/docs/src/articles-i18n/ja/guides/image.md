---
title: 画像を作る
summary: プロンプトとサイズをtext_to_imageに送ります。参照画像を加えると、編集や組み合わせもできます。
type: guide
updated: 2026-12-30
related:
  - /guides/video: 画像をクリップにする
  - /guides/pricing: 画像ごとの料金
  - /errors/task-failures: 画像の生成に失敗したときの対応
---

## プロンプトを送る {#send-a-prompt}

`POST /v1/text_to_image`には、モデル、プロンプト、`ratio`（ピクセル単位のサイズ）を渡します。最も安く始められる方法の1つです。

::sample quickstart-image

使えるサイズはモデルごとに異なります。`auto`に対応し、モデルにサイズを任せられるものもあります。

::playground

## より細かく仕上げる {#get-more-detail}

1枚の画像にどれだけ手間をかけるかなど、設定の多いモデルもあります。

::sample text-to-image

## 参照画像を使う {#use-reference-images}

人物、商品、スタイルの画像を`referenceImages`に加えます。それぞれに`tag`を付け、プロンプトの中で`@`を付けて使います。[参照画像から画像を作る](/guides/using-the-api#make-an-image-from-references)をご覧ください。

タグに対応していないモデルもあります。GPT Image 2.6、Seedream 5.5、Krea Image 3、MiniMax H3 Imageは、代わりに画像の順番で区別します。

## 画像の一部を編集する {#edit-one-part-of-an-image}

[Nano Banana 3](/models/nano_banana_3)では、画像と同じサイズのマスクを使えます。白い部分が変わり、黒い部分はそのまま残ります。

::sample nano-banana-mask

## 画像をレイヤーに分ける {#split-an-image-into-layers}

レイヤー対応モデルは、1枚の画像を背景と透過PNGファイルに分けます。その後、各部分を動かしたり差し替えたりできます。

::sample seedream-layers

::sample seedream-pro-layers

::sample nano-banana-layers

`output`にファイルが入り、`layers`に各ファイルの内容と位置が入ります。Seedreamのモデルでは、返された画像ごとに料金がかかります。

## 編集できるデザインを作る {#make-a-design-you-can-edit}

[Nano Banana 3](/models/nano_banana_3)は、本物のテキストと図形を含むSVGを返せます。

::sample nano-banana-svg

[Ideogram Vector](/models/ideogram_vector)は、手持ちの画像をSVGに変換します。

::sample image-to-vector

## うまくいかないとき {#if-it-fails}

タスクの`failureCode`を確認し、[失敗したタスクを直す](/errors/task-failures)で調べます。
