---
outdated: true
title: Tripo H3.1
summary: テキスト、または最大4方向の画像から、3Dオブジェクトを作ります。
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: リクエストを送り、オブジェクトを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `tripo3d_h3_1`
料金: 1個$0.10から
開発元: Tripo
```

::playground

## できること {#what-it-does}

- [テキストから3Dへ](/guides/3d)。
- [画像から3Dへ](/guides/3d)。

`texture`と`pbr`の両方を`false`にしない限り、テクスチャが付きます。複数の画像を使うときは、それぞれの向きを`type`で指定します。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,024文字 |
| 画像 | 最大4枚。1枚以上必要です。 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| ポリゴン数 | 1,000～2,000,000 |
| ファイル | GLB |

## 料金 {#price}

| | |
| --- | --- |
| テキストから | 1個10クレジット（$0.10） |
| 画像から | 1個20クレジット（$0.20） |
| テクスチャ | 10クレジットを追加、細かいテクスチャは20クレジット |
| 細かい形状 | 20クレジットを追加 |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Tripo。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-mesh--tripo3d_h3_1

### 画像から {#from-images}

::sample image-to-mesh--tripo3d_h3_1
