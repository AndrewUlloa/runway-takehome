---
outdated: true
title: Hunyuan 3D 3.1 Pro
summary: テキスト、または最大8方向の画像から、3Dオブジェクトを作ります。
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: リクエストを送り、オブジェクトを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `hunyuan_3d_3_1_pro`
料金: 1個$0.38から
開発元: Tencent
```

::playground

## できること {#what-it-does}

- [テキストから3Dへ](/guides/3d)。
- [画像から3Dへ](/guides/3d)。

光に反応するマテリアルは`enablePbr`で指定します。正面の画像を必ず入れてください。画像は各辺128～5,000ピクセル、最大8 MBです。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,024文字 |
| 画像 | 最大8枚。1枚以上必要です。 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| ポリゴン数 | 40,000～1,500,000 |
| ファイル | GLB |

## 料金 {#price}

| | |
| --- | --- |
| どのオブジェクトでも | 1個38クレジット（$0.38） |
| 光に反応するマテリアル | 15クレジットを追加 |
| 複数の画像 | 15クレジットを追加 |
| ポリゴン数の指定 | 15クレジットを追加 |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Tencent。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-mesh--hunyuan_3d_3_1_pro

### 画像から {#from-images}

::sample image-to-mesh--hunyuan_3d_3_1_pro

## 2方向の画像を送る {#send-two-views}

::sample mesh-from-two-views
