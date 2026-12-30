---
title: タスクの流れ
summary: タスクは1回の生成です。開始して、実行中は待ち、終わったら結果を受け取ります。
type: concept
updated: 2026-12-30
related:
  - /assets/outputs: リンクの期限が切れる前にファイルを保存する
  - /errors/task-failures: 失敗コードと対処方法を調べる
  - /usage/tiers: 同時に実行できるタスク数
---

## タスクの状態 {#task-states}

APIはすぐにタスクIDを返します。

::sample created-task

その後、`status`は次の状態を経て、3つの結果のいずれかで終わります。

```states
# 待機中
PENDING: 開始を待っています
THROTTLED: 上限を超えています
# 処理中
RUNNING: 出力を生成しています
# 終了
SUCCEEDED: ダウンロードできます
FAILED: 失敗コードを確認
CANCELLED: 自分で止めました
```

::sample pending-task

## タスクの状態を確認する {#check-on-a-task}

SDKでは自動で確認されます。APIを直接呼び出す場合は、5秒以上の間隔でタスクを取得し、短いランダムな遅延を加えてください。

::sample get-task

## タスクを止める {#stop-a-task}

待機中または実行中のタスクを削除すると、キャンセルされます。終了したタスクを削除すると、出力も削除されます。

::sample delete-task

コードが待つのをやめても、タスクは止まりません。結果が不要になったら、タスクをキャンセルしてください。

## 次にすること {#what-to-do-next}

| | |
| --- | --- |
| `THROTTLED` | お使いのティアで同時に実行できるタスク数に達しました。タスクは自動で始まるため、再送信しないでください。 |
| `FAILED` | `failureCode`を確認してください。もう一度試すべきかどうかがわかります。 |
| `CANCELLED` | タスクを止めました。ダウンロードできるものはありません。 |

## ガイドで使ってみる {#use-it-in-a-guide}

```cards
[画像から始める](/guides/video): 静止画を送り、クリップができるのを待ちます。 {start-from-an-image}
[モデルを選ぶ](/guides/choose-a-model): 料金、長さ、入力を比べます。 {choose-a-model}
[本番に進む](/guides/go-live): 実際に使われ始めたら、タスクを見守ります。 {go-live}
```
