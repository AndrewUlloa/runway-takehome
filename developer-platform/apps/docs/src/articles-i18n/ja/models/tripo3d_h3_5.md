---
title: Tripo H3.5
summary: テキストまたは最大4枚の視点画像からGLBメッシュを生成します。最高品質のテクスチャ、テクスチャの位置合わせ、向きを調整できます。
type: model
makes: 3d
added: 2026-12-21
updated: 2026-12-30
related:
  - /guides/3d: リクエストを送り、オブジェクトを受け取る
  - /guides/choose-a-model: 料金、長さ、入力を比べる
  - /assets/inputs: 使える形式とサイズ
---

```facts
モデルID: `tripo3d_h3_5`
料金: 1個$0.30から
開発元: Tripo
```

::playground

- [3Dメッシュの生成](/guides/models#3d-mesh-generation)

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| プロンプト | 最大1,024文字 |
| 画像 | 最大4枚。1枚以上必要です。 |
| 画像のサイズ | リンクは16 MB、アップロードは200 MB、データURIは5 MBまで |

## 出力 {#output}

| | |
| --- | --- |
| 面数 | 1,000～5,000,000 |
| ファイル | GLB |

## 料金 {#price}

| | |
| --- | --- |
| テクスチャなし | 1個30クレジット（$0.30） |
| 標準のテクスチャ | 1個40クレジット（$0.40） |
| 細かいテクスチャ | 1個50クレジット（$0.50） |
| 最も細かいテクスチャ | 1個60クレジット（$0.60） |
| 細かい形状 | 15クレジットを追加 |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Tripo。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### テキストから {#from-text}

::sample text-to-mesh--tripo3d_h3_5

### 画像から {#from-images}

::sample image-to-mesh--tripo3d_h3_5
