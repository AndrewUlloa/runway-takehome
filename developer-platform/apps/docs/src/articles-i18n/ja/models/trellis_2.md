---
outdated: true
title: Trellis 2
summary: 1枚の画像から、テクスチャ付きの3Dオブジェクトを作ります。
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: リクエストを送り、オブジェクトを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `trellis_2`
料金: 1個$0.25から
開発元: Microsoft
```

::playground

## できること {#what-it-does}

- [画像から3Dへ](/guides/3d)。

細かさは`resolution`で決まり、変えなければ1024です。画像は各辺4,096ピクセルまでです。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 画像 | 1点 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| 解像度 | `512`, `1024`, `1536` |
| テクスチャのサイズ | `1024`, `2048`, `4096` |
| ポリゴン数 | 5,000～2,000,000 |
| ファイル | GLB |

## 料金 {#price}

| | |
| --- | --- |
| 細かさ 512 | 1個25クレジット（$0.25） |
| 細かさ 1024 | 1個30クレジット（$0.30） |
| 細かさ 1536 | 1個35クレジット（$0.35） |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Microsoft。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

::sample image-to-mesh--trellis_2

## 細かさを選ぶ {#choose-the-detail}

::sample trellis-mesh
