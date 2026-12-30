---
outdated: true
title: ナレッジベース
summary: キャラクターにドキュメントを渡すと、その内容に基づいて答えます。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: 変わる情報を調べる
  - /characters/concepts#change-it-for-one-call: 特定の人について伝える
---

## ドキュメントに書く内容 {#what-to-put-in-a-document}

よくある質問への答え、製品の詳細、授業の内容、ゲームのルールなど、通話ごとに変わらない情報を書きます。注文の状況のように変わる情報には、[サーバーツール](/characters/tools/server-tools)を使います。

| | |
| --- | --- |
| 形式 | プレーンテキストまたはMarkdown |
| 1つのドキュメント | 200,000文字まで |
| 1つのキャラクター | すべてのドキュメントを合わせて50,000トークンまで |

わかりやすい見出しと短い答えにすると、キャラクターが必要な部分を見つけやすくなります。

## ドキュメントを作成する {#create-a-document}

::sample faq-document

レスポンスのIDを保存します。次の手順で必要です。

## キャラクターに関連付ける {#link-it-to-a-character}

::sample avatar-set-documents

> [!WARNING] リスト全体が置き換わります
> 残したいドキュメントをすべて送ります。IDは50個までです。送らなかったものは関連付けが外れます。

## 通話を始める {#start-a-call}

追加で送るものはありません。キャラクターはすでにドキュメントの内容を知っています。

::sample session-with-documents

ドキュメントにしか答えがないことを質問して、うまく動くか確認します。

## ドキュメントを変更する {#change-a-document}

新しい名前、新しい本文、またはその両方を送ります。送らなかったものは変わりません。

::sample faq-document-update

これらの操作は、デベロッパーポータルのキャラクターのページでもできます。
