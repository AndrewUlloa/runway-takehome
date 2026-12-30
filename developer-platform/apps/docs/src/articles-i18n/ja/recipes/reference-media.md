---
title: 参照素材のガイドライン
summary: レシピの仕上がりは、渡す参照画像と参照動画の質で決まります。商品、スタイル、人物の参照素材を、最良の結果が得られるように準備するためのガイドラインです。
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: ファイルの種類とサイズ
  - /assets/uploads: 自分のコンピューターからファイルを送る
  - /policies/usage-rules: アップロードしてよいもの
---

すべてのレシピは、**参照素材**、つまり出力を商品、ブランド、人物に結びつける画像や動画に基づいて動作します。質の高い参照素材は、出力の品質を左右する最大の要素です。このページでは、種類ごとの準備方法を説明します。

対応するファイル形式、サイズ、上限は、[入力](/assets/inputs)をご覧ください。参照素材をURLやbase64のデータURIとして渡す方法は、[APIを使う](/guides/using-the-api#uploading-base64-encoded-images-as-data-uris)をご覧ください。

## 基本原則 {#general-principles}

* **解像度** — 手元にある最も高品質な素材を使います。低解像度や圧縮の強い参照素材は、出力の質を下げます。
* **分離** — 参照素材の被写体がはっきりと主役になり、余計なものや気を散らす要素がないようにします。
* **照明** — 均一でニュートラルな照明が最も忠実に再現されます。強い影や色かぶりは、結果に残ることがあります。
* **1つの参照素材に被写体は1つ** — レシピで特に求められている場合を除き、主役が複数ある参照素材は避けます。

## 商品画像 {#product-images}

使用するレシピ：[Product Ad](/recipes/product-ad)、[Product Swap](/recipes/product-swap)、[Product Campaign Image](/recipes/product-campaign-image)、[Product UGC](/recipes/product-ugc)。

* 商品を中央に置き、何かに隠れないようにします。
* 商品を分離しやすいよう、すっきりした無地の背景を選びます。
* 見せたい角度で撮影します。レシピは、見えている部分をもとに処理します。
* 商品への強い映り込み、透かし、重ねた文字は避けます。

## スタイル参照画像 {#style-reference-images}

使用するレシピ：[Marketing Stock Image](/recipes/marketing-stock-image)、[Product Campaign Image](/recipes/product-campaign-image)。

* 配色、照明、雰囲気に一貫性のある参照素材を選びます。
* 1枚ではなく、互いに補い合う画像を数枚指定します。まとまりのある少数の画像のほうが、スタイルを確実に定められます。
* 1つのリクエストに相反するテイストを混ぜないでください。別々に生成してから選びます。

## 人物とインフルエンサーの参照素材 {#talent-and-influencer-references}

使用するレシピ：[Product UGC](/recipes/product-ugc)。

* 顔が見え、何にも隠れていない、鮮明で明るい参照画像を使います。
* 特定の印象を反映させたい場合を除き、自然な表情と構図を選びます。
* **権利と同意**：描写する許可を得た人物の参照素材のみを使ってください。送信する肖像の権利については、お客様が責任を負います。利用ポリシーは[コンテンツモデレーション](/api-details/moderation)をご覧ください。

## 参照動画 {#reference-videos}

使用するレシピ：[Product Swap](/recipes/product-swap)、[Multi-Shot Video](/recipes/multi-shot-video)。

* 被写体がはっきり見え、構図が一貫している元動画を選びます。
* 手ブレの多いクリップやカットの速いクリップより、動きの安定した映像のほうがきれいな結果になります。
* Product Swapで最も自然に差し替えるには、新しい商品のカテゴリーと大まかな形を、動画の商品に合わせます。

## 次のステップ {#next-steps}

- [入力](/assets/inputs)：対応するファイルの種類、サイズ、アップロードの上限。
- [すべてのレシピを見る](/recipes)：レシピの一覧と、それぞれに必要な入力をご覧ください。
