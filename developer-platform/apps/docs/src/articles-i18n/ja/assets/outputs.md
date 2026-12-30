---
outdated: true
title: 出力を保存する
summary: 完成したファイルのリンクは、24～48時間で使えなくなります。タスクが成功したら、すぐに各ファイルをダウンロードしてください。
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: タスクの完了を知る
  - /guides/professional-outputs: ProRes、連番画像、HDRで書き出す
---

## ファイルの場所 {#where-the-file-is}

タスクが成功すると、`output`に1つ以上のリンクが入ります。

::sample finished-task

各リンクはキーなしで開けます。そのため、ユーザーには見せないでください。いずれ使えなくなるうえ、それまではリンクを持つ人なら誰でも開けます。

## 自分のストレージに保存する {#save-it-to-your-own-storage}

1. 状態が`SUCCEEDED`になったら、`output`のリンクをすべてダウンロードします。
2. タスクIDを名前に入れて、ファイルを自分のバケットに保存します。
3. ユーザーには自分のコピーを配信します。

リンクの期限が切れた場合は、IDでタスクをもう一度取得すると新しいリンクが得られます。ただし、これを保存の代わりにしないでください。

## できあがるもの {#what-you-get}

| | |
| --- | --- |
| 動画 | MP4。[プロ向けの形式](/guides/professional-outputs)を指定した場合を除きます。 |
| 画像 | 画像ごとに1つのリンク。レイヤー対応モデルでは、レイヤーごとに1つです。 |
| 読み上げ、音楽、効果音 | 1つの音声ファイル |
| 3D | 1つのGLBファイル |

## HappyWan Primeの4K {#4k-from-happywan-prime}

[HappyWan Prime](/models/happywan_prime)は、4Kの場合、標準の動画でもHDRの動画でも10ビットのHEVCファイルを返します。変換すると色の情報が失われることがあるため、元のファイルを残してください。`auto_4k`を使う場合、サイズはファイル自体から読み取ります。HDRを確認するには、HDRに対応したプレーヤーと画面を使ってください。

## 3Dファイル {#3d-files}

[Trellis 2](/models/trellis_2)は必ずテクスチャを付けます。[Tripo H3.1](/models/tripo3d_h3_1)と[Hunyuan 3D 3.1 Pro](/models/hunyuan_3d_3_1_pro)は、形状だけを返すこともできます。OBJやFBXは選べないため、必要な場合はGLBを変換してください。
