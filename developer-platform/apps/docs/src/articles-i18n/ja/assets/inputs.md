---
outdated: true
title: 入力
summary: 送れる画像、動画、音声の形式、サイズ、縦横比。
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: この上限を超えるファイルを送る
  - /errors/troubleshooting: 拒否されたファイルを直す
  - /guides/choose-a-model: 各モデルで使える入力を調べる
---

## サイズの上限 {#size-limits}

| 種類 | HTTPSリンク | データURI | アップロード |
| --- | --- | --- | --- |
| 画像 | 16 MB | 5 MB | 200 MB |
| 動画 | 32 MB | 5 MB | 200 MB |
| 音声 | 32 MB | 5 MB | 200 MB |

データURIは、元のファイルより約3分の1大きくなります。5 MB以内に収めるには、3.3 MB以下のファイルを使ってください。モデルによっては、さらに低い上限があります。

## リンクの条件 {#rules-for-links}

- `https://`とドメイン名を使います。IPアドレスは使えません。
- アドレスは2,048文字以内にします。
- `HEAD`リクエストに応答し、正しい`Content-Type`と`Content-Length`を送ります。`application/octet-stream`は使えません。
- リダイレクトは使わないでください。Runwayはたどりません。
- ボットをブロックしている場合は、`RunwayML API/`で始まるユーザーエージェントを許可します。

## データURIの条件 {#rules-for-data-uris}

ファイルの種類の後に、base64のテキストを続けます。例：`data:image/jpeg;base64,`。フィールドの説明に別の指定がない限り、リンクを使えるところならどこでも使えます。

## どれを使うか {#which-one-to-use}

最も速いのはリンクです。ファイルが届く前にRunwayが処理を始められるからです。データURIは、小さなファイルなら手順が減りますが、リクエスト自体は遅くなります。それ以外には[アップロード](/assets/uploads)を使います。

## 画像 {#images}

| 形式 | Content-Type |
| --- | --- |
| JPEG | `image/jpeg`または`image/jpg` |
| PNG | `image/png` |
| WebP | `image/webp` |

GIFは使えません。参照画像は、640×640ピクセルから4Kの間にします。どの辺も8,000ピクセル以下にしてください。

## 動画 {#videos}

| ファイル | Content-Type | コーデック |
| --- | --- | --- |
| `.mp4` | `video/mp4` | H.264, H.265, AV1 |
| `.mov` | `video/quicktime` | H.264, H.265, ProRes |
| `.mkv` | `video/x-matroska` | H.264, H.265, VP8, VP9, AV1 |
| `.webm` | `video/webm` | VP8, VP9, AV1 |
| `.3gp` | `video/3gpp` | H.264 |
| `.ogv` | `video/ogg` | Theora |

AVI、FLV、MPEG-2、`.mov`内のMJPEGなどの古い形式も使えますが、同じサイズでは画質が劣ります。Runwayは、ファイル名ではなくヘッダーから種類を判断します。

## 音声 {#audio}

| ファイル | Content-Type | コーデック |
| --- | --- | --- |
| `.mp3` | `audio/mpeg`または`audio/mp3` | MP3 |
| `.wav` | `audio/wav`、`audio/wave`、`audio/x-wav` | PCM |
| `.flac` | `audio/flac`または`audio/x-flac` | FLAC |
| `.m4a` | `audio/mp4`または`audio/x-m4a` | AAC, ALAC |
| `.aac` | `audio/aac`または`audio/x-aac` | AAC |

## 縦横比 {#shape}

画像や動画が指定した`ratio`と合わない場合、APIが中央から切り抜きます。使える縦横比の範囲も、モデルごとに異なります。数値は、幅を高さで割ったものです。

| モデル | 最も縦長 | 最も横長 |
| --- | --- | --- |
| Gen-4.5 | 0.5 | 2 |
| Gen-4 TurboとAct-Two | 0.5 | 2.358 |
| SeedanceとKling | 0.4 | 2.5 |
| MiniMax H3とH3 Max | 0.2 | 4 |
| Veo 3.1とGemini Omni Flash | 0.5 | 2 |
| HappyHorse 1.0 | 0.55 | 1.8 |
| Nano BananaとMiniMax H3 Image | 0.25 | 4 |
| Ideogram 4.5 | 0.167 | 6 |

Seedanceは、範囲外の画像も拒否しません。代わりに黒い帯を加えます。

## 3D用の画像 {#3d-pictures}

1つの物を写した画像を送ります。Trellis 2で使えるのは、各辺4,096ピクセル以下の画像1枚だけです。TripoとHunyuanについては、[ほかの角度を加える](/guides/3d#add-more-views)をご覧ください。
