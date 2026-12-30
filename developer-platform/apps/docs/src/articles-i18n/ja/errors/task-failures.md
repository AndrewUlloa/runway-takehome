---
outdated: true
title: 失敗したタスクを直す
summary: タスクのfailureCodeを確認します。リクエストを変えるべきか、もう一度送るべきかがわかります。
type: guide
updated: 2026-12-30
related:
  - /errors/errors: タスクが始まる前にリクエストを止めるエラー
  - /api-details/moderation: Runwayが確認し、ブロックするもの
  - /assets/inputs: 送るファイルの上限
---

## コードを見つける {#find-the-code}

失敗したタスクの状態は`FAILED`で、`failure`にメッセージ、`failureCode`にコードが入ります。プログラムではコードを使ってください。メッセージは変わることがあります。

## 再試行すべきもの {#which-ones-to-retry}

ターミナルでは、コマンドが`Code:`の後にコードを表示します。

| コードの先頭 | 意味 | 再試行する？ |
| --- | --- | --- |
| `SAFETY` | プロンプト、ファイル、または結果がブロックされました | しない。先に内容を変えます。 |
| `INPUT_PREPROCESSING.SAFETY.TEXT` | プロンプトがブロックされました | しない。先に内容を変えます。 |
| `INPUT_PREPROCESSING.INTERNAL` | 確認の処理自体が失敗しました | 少し待ってからする |
| `INTERNAL.BAD_OUTPUT` | 結果の品質が不十分でした | プロンプトを変えてからする |
| `ASSET.INVALID` | ファイルがモデルに合っていません | しない。ファイルを直します。 |
| `THIRD_PARTY.UNAVAILABLE` | モデルの提供元が停止しています | 後でする |
| `INTERNAL` | Runway側で問題が発生しました | 少し待ってからする |

## SAFETY {#safety}

Runwayの確認で、リクエストまたは結果がブロックされました。`SAFETY.INPUT`は送った内容、`SAFETY.OUTPUT`はモデルが作った内容を指します。`TEXT`などの最後の部分は原因の手がかりです。間違っていることもあるため、調査に使い、ユーザーには見せないでください。

> [!WARNING] 入力がブロックされるとクレジットを使います
> ほかの失敗ではクレジットが戻りますが、`SAFETY.INPUT`では戻りません。ブロックされるリクエストが多すぎると、[アカウントが利用停止](/api-details/moderation)になることもあります。

## INPUT_PREPROCESSING.SAFETY.TEXT {#input-preprocessing-safety-text}

モデルが動く前に、プロンプトがブロックされました。プロンプトを変えてから、もう一度送ってください。

## INPUT_PREPROCESSING.INTERNAL {#input-preprocessing-internal}

失敗したのは確認の処理で、プロンプトではありません。少し待ってから、同じリクエストを送ってください。

## INTERNAL.BAD_OUTPUT {#internal-bad-output}

モデルの作ったものが、Runwayの品質確認を通りませんでした。最も多いコードは`INTERNAL.BAD_OUTPUT.01`です。次の原因がないか確認してから、もう一度試してください。

- 送った画像や動画に、ロゴ、透かし、文字が重なっている。
- プロンプトで、画面の中に文字を入れるよう求めている。
- 場面を説明するのではなく、プロンプトを書くようモデルに求めている。

## ASSET.INVALID {#asset-invalid}

ファイルがこのモデルに合っていません。大きさ、長さ、縦横比をモデルのページと照らし合わせてください。同じファイルでは、また失敗します。

## THIRD_PARTY.UNAVAILABLE {#third-party-unavailable}

このモデルを運営する会社が応答できませんでした。数分待ってください。待てない場合は、別のモデルか[Model Router](/model-routers)を使ってください。

## INTERNAL {#internal}

Runway側で問題が発生しました。コードが空の場合も同じ意味です。少し待ってから、もう一度リクエストを送ってください。
