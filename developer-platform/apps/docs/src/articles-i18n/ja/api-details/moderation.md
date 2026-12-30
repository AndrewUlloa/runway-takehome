---
outdated: true
title: コンテンツの審査
summary: Runwayは、すべてのプロンプト、画像、動画を確認します。ブロックされるリクエストが多すぎると、アカウントが利用停止になることがあります。
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: SAFETYコードを調べる
  - /policies/warnings-and-appeals: 利用停止になったときの対応
  - /policies/usage-rules: モデルごとに異なるルール
---

## ルール {#the-rule}

リクエストの内容も結果も、すべて確認されます。[ブロックされるもの](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)の一覧は、Runwayのヘルプセンターにあります。

## ブロックされた場合 {#what-happens}

- タスクが`FAILED`で終わり、`failureCode`が`SAFETY`で始まります。
- ブロックされたプロンプトやファイルにもクレジットを使います。
- 同じリクエストはまたブロックされるため、再試行しないでください。
- ブロックされるリクエストが多いと、アカウントが利用停止になることがあります。

## アカウントを守る {#protect-your-account}

アプリの利用者がプロンプトを書く場合、その内容が原因でアカウントが利用停止になることがあります。渡す前に内容を確認してください。

1. すべてのプロンプトと画像を、自分で選んだ審査サービスに通します。
2. Runwayがリクエストをブロックしたら、利用者に内容を変えるよう伝えます。
3. ユーザーごとにブロックの回数を数え、何度も繰り返す人は止めます。

## 著名人を許可する {#allow-public-figures}

画像と動画のリクエストは自動で確認されます。見分けのつく著名人についての確認を緩めるには、`contentModeration`の`publicFigureThreshold`を`low`にします。ほかの確認は引き続き行われます。

## 再審査を依頼する {#ask-for-a-review}

アカウントが利用停止になった場合は、[再審査を依頼](/policies/warnings-and-appeals)します。サインインに使っているメールアドレスから送ってください。
