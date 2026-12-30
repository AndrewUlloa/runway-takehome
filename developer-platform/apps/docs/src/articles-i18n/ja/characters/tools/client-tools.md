---
outdated: true
title: クライアントツール
summary: キャラクターがブラウザでウィンドウを開いたり、ページを移動したり、何かを指し示したりできるようにします。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: キャラクターに答えが必要なとき
  - /characters/tools/best-practices: よい説明を書く
---

## ツールを説明する {#describe-your-tools}

ツールごとに、名前、説明、必要な値を書きます。キャラクターは、説明を見ていつ使うかを判断します。

::sample let-a-character-act-on-the-page--lib-tools-ts

このようなスキーマがあれば、値が間違っている呼び出しは無視されるので、ページが壊れません。

## セッションと一緒に送る {#send-them-with-the-session}

::sample let-a-character-act-on-the-page--lib-create-session-ts

このファイルには4つのバージョンがあります。自分のツール、Runwayのページ操作、その両方、クライアントツールとサーバーツールの組み合わせから、合うものを使ってください。

## ページで反応する {#react-in-the-page}

これを`AvatarCall`、`AvatarProvider`、`AvatarSession`のいずれかの中に置きます。`useClientEvent`は1つのツールを、`useClientEvents`はすべてのツールを受け取ります。

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

通話を始めて、ツールの内容について質問してみましょう。キャラクターが話している間にウィンドウが開きます。

## 用意されたページ操作を使う {#use-the-ready-made-page-actions}

よく使う操作は、自分でツールを書かなくても使えます。セッションと一緒に`pageActionTools`を送り、通話に`PageActions`を追加します。

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

| | |
| --- | --- |
| `click` | ページのその部分をクリックする |
| `scroll_to` | その部分までスクロールする |
| `highlight` | その部分を少しの間、枠で囲む |

キャラクターは、`id`または`data-avatar-target`で各部分を見つけます。

::sample let-a-character-act-on-the-page--page-targets-html

> [!WARNING] クリックできるものを選んでください
> キャラクターは聞き間違えることがあります。支払い、削除、送信をするボタンは、ページで確認を求める場合を除いて、対象にしないでください。
