---
outdated: true
title: ツールの呼び出し
summary: キャラクターが会話しながら、調べものをしたりページを変えたりできるようにします。
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: 毎回うまく動くツールを書く
  - /characters/tools/reference: すべての上限を1か所で見る
---

## ツールが呼び出されたときの流れ {#what-happens-when-a-tool-is-called}

```states
# 相手
質問: 注文12345はどこですか？
# キャラクター
選ぶ: 合うツールを選ぶ
# あなたのコード
実行: 何かを表示するか、答えを探す
# キャラクター
返答: わかったことを伝える
```

キャラクターは、ツールの名前と聞き取った内容を送ります。

::sample tool-call

## ツールの種類を選ぶ {#choose-the-kind-of-tool}

| クライアントツール | サーバーツール |
| --- | --- | --- |
| 実行場所 | 相手のブラウザ | あなたのサーバー |
| 向いている用途 | ウィンドウを開く、ページに移動する、何かを指し示す | 注文、アカウント、料金など、非公開の情報全般 |
| キャラクターが結果を知るか | いいえ | はい |
| APIでの種類 | `client_event` | `backend_rpc` |

1つのセッションで両方を使えます。ツールは合わせて20個までです。

```cards
[クライアントツール](/characters/tools/client-tools): キャラクターがページを変えられるようにします。
[サーバーツール](/characters/tools/server-tools): キャラクターが答えを調べられるようにします。
```
