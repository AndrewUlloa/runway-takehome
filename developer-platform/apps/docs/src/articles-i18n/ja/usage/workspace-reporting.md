---
outdated: true
title: ワークスペースのレポート
summary: 管理しているすべてのワークスペースについて、Runwayアプリの使用状況、メンバー、監査ログを書き出します。
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: 代わりにAPIの使用状況を調べる
  - /guides/enterprise: 利用を申し込む
  - /errors/errors: 429に対応する
---

> [!INFO] Enterpriseプラン向け
> ほかのプロジェクトには`401`が返ります。

## 書き出せるもの {#what-you-can-export}

| | |
| --- | --- |
| 使用状況 | 生成ごとに1行。作成した人と料金が入ります |
| メンバー | ワークスペースごとに、1人につき1行 |
| 監査ログ | サインイン、メンバーの変更、ダウンロード、共有、お支払い |

対象はRunwayアプリです。自分のAPIプロジェクトで使った分は、[リクエストのタグ](/usage/request-tags)で調べてください。2つのクレジットは別々です。

## ワークスペースに接続する {#connect-your-workspace}

1. デベロッパーポータルで**管理**、**接続**の順に開き、コードを作成します。
2. コードをRunwayアプリに貼り付けます。

自分として接続すると、管理者になっているすべてのワークスペースが見えます。ワークスペースとして接続すると、そのワークスペースだけが見えます。接続していないと、リクエストには`400`が返ります。

## 1か月分の使用状況を書き出す {#export-a-month-of-usage}

`from`は含まれ、`to`は含まれません。

::sample month-of-usage

::sample workspace-usage-response

- **`transactionId`を保存**し、同じものが出てきたら行を更新します。この値は変わりませんが、`status`は変わることがあります。
- **`credits`を合計**すると、実際の料金がわかります。返金は、マイナスの値を持つ別の行になります。
- **`userId`でまとめます**。アカウントが削除されると`email`は空になるためです。
- **`null`になる場合があります**。App Studioの`taskId`と、古い作業の`projectId`です。

`projectId`はRunwayアプリのプロジェクトで、APIプロジェクトではありません。

## すべてのページを読む {#read-every-page}

1回のレスポンスは最大100行です。`hasMore`が`true`の間は、同じ条件で`nextCursor`を`cursor`として送ります。サンプルでは自動で行います。

## ワークスペースを選ぶ {#choose-workspaces}

`workspaceIds`に最大50個のIDを送ります。1つでも間違っていると`400`が返るため、入力ミスでレポートの行が抜けることはありません。複数の組織に接続している場合は、`organizationId`も加えてください。

::sample usage-for-workspaces

## ワークスペースごとにクレジットを合計する {#total-the-credits-for-each-workspace}

::sample roll-up-usage

::sample usage-totals-response

`projectId`、`userId`、`tool`でも、同じようにまとめられます。

## メンバーを一覧にする {#list-members}

未承認の招待や削除された人も含め、現在の状態の全員が返ります。

::sample member-snapshot

::sample workspace-members-response

| status | deactivationReason | 意味 |
| --- | --- | --- |
| `active` | `null` | メンバー |
| `invited` | `null` | まだ承認していません |
| `deactivated` | `removed` | 削除されました |
| `deactivated` | `invite_ended` | 招待が辞退されたか、取り消されました |
| `deactivated` | `suspended` | Runwayアカウントが利用停止になっています |

3つのワークスペースにいる人は、3行になります。`lastActiveDate`は最後にサインインした日ではなく、Runwayをどこかで最後に使った日です。

## 監査ログを読む {#read-the-audit-log}

新しいイベントから順に返ります。最大50個の`actions`、または最大50個の`actorEmails`で絞り込めます。

::sample audit-log-filter

::sample audit-log-response

## 1つのイベントを読む {#read-one-event}

::sample audit-log-event

::sample audit-event-response

`metadata`の内容は操作によって変わるため、フィールドがあるか確認してから使ってください。`404`は、イベントが自分のワークスペースの外にあるという意味の場合もあります。

## 毎晩実行する {#run-it-every-night}

一度に丸1日分を取得します。ある日の終わりが次の日の始まりになるため、同じ行を2回数えることはありません。

::sample usage-for-one-day

メンバーには日付がありません。毎回コピーを置き換え、変化を見たい場合は古いコピーも残してください。

## 上限とエラー {#limits-and-errors}

エンドポイントごとに、10秒間に10リクエストまで送れます。

| ステータス | 原因 |
| --- | --- |
| `400` | 絞り込み条件の誤り、接続なし、または管理していないワークスペース |
| `401` | キーの誤り、またはEnterpriseではないプラン |
| `404` | 監査イベントが存在しないか、見る権限がありません |
| `429` | リクエストが多すぎます。待ってからもう一度試してください。 |
