---
title: ワークスペースの使用量、メンバー、監査ログをエクスポートする
summary: 組織が管理するRunwayのウェブアプリのワークスペースについて、生成ごとのクレジット使用量、メンバーのスナップショット、監査ログの履歴を取得します。費用の配賦、シートの照合、監査パイプライン、セキュリティレビューにAPIを利用できます。
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: 代わりにAPIの使用状況を調べる
  - /guides/enterprise: 利用を申し込む
  - /errors/errors: 429に対応する
---

> [!NOTE] エンタープライズプラン限定
> これらのエンドポイントは、エンタープライズプランの組織でのみ動作します。それ以外のプロジェクトからのリクエストには`401`が返されます。

4つのエンドポイントが、APIプロジェクトにリンクされたRunwayのウェブアプリのワークスペースについて報告します。消費クレジット付きの生成ごとの行、ロールとステータス付きのメンバーごとの行、そして監査ログのエントリ（一覧、または詳細付きの1件）を取得できます。

主な用途は次のとおりです。

* 消費したクレジットを、使ったクライアントやコストセンターに配賦する。
* シートの保有者を照合し、アクセスを解除すべき人を見つける。
* すでに運用しているログやセキュリティのツールに、監査イベントを取り込む。
* セキュリティレビューのために、Runwayでの操作の完全な記録を取得する。

一度だけ確認したい場合は、ウェブアプリを使ってください。[Enterprise Analytics](https://help.runwayml.com/hc/en-us/articles/27339017751699-Enterprise-Analytics)と[Enterprise Audit Logs](https://help.runwayml.com/hc/en-us/articles/53089650822803-Enterprise-Audit-Logs)は、どちらも画面上で絞り込み、CSVにエクスポートできます。APIは、人の手を介さずにデータの同期を保つためのものです。

`/v1/organization/usage`は別のもので、このAPIプロジェクトが自身の呼び出しに消費した分を報告します。ウェブアプリのクレジットとAPIのクレジットは[別々に管理](https://help.runwayml.com/hc/en-us/articles/50683115755155-Runway-API-FAQs)されています。APIの消費にラベルを付け、チームやキャンペーンごとに分けるには、[リクエストのタグ](/usage/request-tags)をご覧ください。

> [!NOTE] ヒント
> パラメーターとフィールドの正確な定義は、[APIリファレンス](/api)をご覧ください。

## 始める前に {#before-you-start}

APIプロジェクトを[Runwayアカウントにリンク](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts)する必要があります。開発者ポータルのManage → Connectionsでワンタイムコードを生成し、ウェブアプリに貼り付けます。

APIプロジェクトが読み取れる範囲は、リンクを作成した人によって決まります。

* 個人が作成したリンクは、その人が[管理者](https://help.runwayml.com/hc/en-us/articles/43200006470163-Role-permissions-table)である組織のすべてのワークスペースを対象とします。
* ワークスペースとして操作しているときに作成したリンクは、そのワークスペースのみを対象とします。

APIからこの範囲を広げることはできません。リンクがない場合、リクエストは`400`と`No workspace is linked to this API project.`で失敗します。

すべてのリクエストに標準のヘッダーが必要です。

```sh ヘッダー
Authorization: Bearer $RUNWAYML_API_SECRET
X-Runway-Version: 2024-11-06
```

## 1か月分のクレジット使用量をエクスポートする {#export-a-month-of-credit-usage}

`/v1/organization/webapp/usage`は、生成ごとに1行を、新しい順に返します。ここでは`from`と`to`の両方が必須です。`from`の時刻は含まれ、`to`の時刻は含まれません。

::sample month-of-usage

**Node**

どのSDKにも専用の型付きメソッドはないため、クライアントの汎用の`get`を使います。

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const page = await client.get('/v1/organization/webapp/usage', {
  query: { from: '2026-01-01T00:00:00Z', to: '2026-02-01T00:00:00Z' },
});
```

各行には、誰が、何を、どこで生成し、いくらかかったかが示されます。

::sample workspace-usage-response

注意が必要なフィールドがいくつかあります。

* `transactionId`は行ごとに一意で、リクエスト間でも変わりません。取得範囲が重なったときの重複の除去に使えます。
* `taskId`は、その行が属する生成です。請求とその返金は同じ値を共有します。生成のないApp Studioの使用量では`null`になります。
* `type`は`charge`または`refund`です。返金は`credits`が負の値の独立した行になるため、`credits`を合計すると返金分が差し引かれます。
* `email`は、その人のアカウントが完全に削除されると空になります。レポートのキーには`userId`を使ってください。
* `timestamp`は生成が請求された時刻で、請求書との照合の基準になります。
* `unit`は常に`credits`です。

`status`、`outputType`、`outputCount`は、請求時ではなく、リクエストした時点の生成の状態を表します。そのため、`status`は取得のたびに変わることがあります。行を保存する場合は、`transactionId`をキーにupsertしてください。返金の行にも生成の`status`が入るため、返金があっても生成が失敗したとは限りません。`outputCount`は生成が返したファイルの数で、後で削除されたものも含みます。実行中や失敗後など、何も返していない場合は`0`です。`taskId`が`null`の場合や、生成がもう存在しない場合は、3つとも`null`になります。種類が記録されていない場合も、`outputType`は`null`です。`status`と`outputType`が取りうる値は、[APIリファレンス](/api)に記載しています。

`projectId`と`projectName`は、生成が行われたウェブアプリのプロジェクトを示します。これはワークスペース内のプロジェクトで、APIプロジェクトではありません。行にプロジェクトが記録されていない場合、どちらも`null`になります。プロジェクト外での作業、App Studioの使用量、プロジェクトの記録が導入される前（2026年5月下旬～8月中旬）の生成が該当します。`projectName`はプロジェクトの現在の名前なので、集計には`projectId`を使ってください。アーカイブまたは削除されたプロジェクトでも、両方の値は残ります。

これらは集計ではなく、生の行データです。集計用のエンドポイントはありません。ワークスペースごとのクレジットや月間アクティブユーザー数などの合計は、自分で計算します。下の配賦の例では、それを行っています。

## すべての行をページ送りで取得する {#page-through-every-row}

3つの一覧エンドポイントは、`data`、`hasMore`、`nextCursor`という同じ形式で返します。`limit`には1～100を指定でき、既定は50です。次のページを取得するには、同じフィルターのまま、`nextCursor`を`cursor`として送ります。カーソルは中身を解釈せず、そのまま渡してください。`hasMore`が`false`、`nextCursor`が`null`になったら完了です。

::sample roll-up-usage

利用の多い月は数千行になるため、下のレート制限に注意してください。

## 特定のワークスペースについて報告する {#report-on-specific-workspaces}

3つの一覧エンドポイントすべてで、2つの省略可能なフィルターを使えます。`workspaceIds`には、カンマ区切りのIDを最大50個指定でき、既定ではリンクしたアカウントが管理するすべてのワークスペースが対象になります。範囲外のIDがあると、リクエスト全体が`400`で失敗します。入力ミスによって、気づかないうちにレポートの範囲が狭まることはありません。`organizationId`は[組織](https://help.runwayml.com/hc/en-us/articles/40261817303699-Organization-spaces-for-Enterprise)を選びます。リンクした組織が1つなら省略でき、複数なら必須です。どちらも、3つの一覧リクエストのいずれにも追加できます。

::sample usage-for-workspaces

## 使用量を集計して配賦する {#roll-usage-up-for-chargeback}

すべての行に`workspaceId`と`credits`が含まれるため、配賦レポートは、すでに取得した行をグループ化するだけで作れます。

これで、請求の根拠となる数値が得られます。

::sample usage-totals-response

プロジェクトごとの内訳は`projectId`、人ごとの内訳は`email`、支出先を見るには`tool`でグループ化します。エンタープライズのクレジットは[1つの共有プール](https://help.runwayml.com/hc/en-us/articles/32117491177619-Enterprise-Credits)から消費され、どう配分するかは自由に決められます。

## ワークスペースのメンバーのスナップショットを取得する {#take-a-snapshot-of-workspace-members}

`/v1/organization/webapp/members`は、ワークスペースごと、人ごとに1行を返します。現在のメンバー、保留中の招待、削除されたメンバーが含まれます。呼び出した時点のワークスペースの状態を表すため、`from`や`to`はありません。

::sample member-snapshot

各行には、その人が誰か、どのワークスペースの行か、ロール、現在もメンバーかどうかが示されます。

::sample workspace-members-response

`status`と`deactivationReason`を合わせて見ると、各メンバーシップの状態がわかります。

| `status` | `deactivationReason` | 意味 |
| - | - | - |
| `active` | `null` | ワークスペースのメンバー。 |
| `invited` | `null` | 招待済みで、まだ承諾されていない。 |
| `deactivated` | `removed` | 以前はメンバーで、ワークスペースから削除された。 |
| `deactivated` | `invite_ended` | 招待が辞退された、または取り消された。どちらも同じように記録されます。 |
| `deactivated` | `suspended` | その人のRunwayアカウントが停止されている。 |

注意が必要なフィールドがいくつかあります。

* 複数のワークスペースに属する人には、ワークスペースごとに1行があります。人数を数えるには、`userId`でグループ化します。`userId`のない招待は`email`を使います。
* `membershipId`は行ごとに一意で、リクエスト間でも変わらないため、保存した行の更新に使えます。
* `userId`は、まだRunwayアカウントのないメールアドレスへの招待では`null`です。それ以外の場合は、レポートのキーに使ってください。メールアドレスが変わっても同じ値のままです。
* `role`は`viewer`、`editor`、`admin`、`non-generating-admin`（Billing Admin）のいずれかです。
* Runwayアカウントが削除された人は含まれません。

`deprovisionedAt`は、メンバーシップが終了したおおよその時刻、つまり最後に変更された時刻です。停止中のアカウントを含め、メンバーシップが終了していない間は`null`です。`lastActiveDate`は、その人がいずれかのワークスペースでRunwayを最後に使ったUTCの日付なので、`deprovisionedAt`より後になることがあります。ログイン時刻ではなく日付です。正確なログインは、監査イベントの`UserLogin`と`SSOLogin`で確認してください。招待を承諾していない人や、利用の記録がない人の`lastActiveDate`は`null`です。

行は`membershipId`の順に並びます。

## 監査ログを読む {#read-the-audit-log}

`/v1/organization/webapp/audit_logs`は、管理者がOrganization Settings → Audit Logsで見るものと同じイベントを新しい順に、同じ形式とフィルターで返します。ここでは`from`と`to`は省略可能です。両方を省略すると、すべての履歴をさかのぼれます。

このエンドポイント固有のフィルターが2つあります。`actions`には最大50個の監査アクションを指定でき、対応していない値は`400`で拒否されます。`actorEmails`には最大50個のメールアドレスを指定でき、Runwayが認識しないアドレスの場合は、エラーではなく空のページが返されます。

対応するアクションは、ログインとSSOのプロビジョニング、メンバーシップの変更、アセットと共有の操作、請求のイベントなどで、`AssetDownloaded`や`CreditsTransferred`も含まれます。使用できるすべての値は、[APIリファレンス](/api)に記載しています。

::sample audit-log-filter

::sample audit-log-response

`actorUsername`と`actorEmail`はどちらも`null`になることがあるため、操作した人の特定に頼らないでください。`actorDeleted`は、その人が後に削除されたことを示します。

## 1件のイベントの詳細を取得する {#get-the-full-detail-for-one-event}

1件のイベントについて記録されたすべての情報は、`eventId`を指定して取得します。

::sample audit-log-event

一覧のフィールドに加えて、アクション固有の`metadata`と、調査に必要なリクエストの詳細が得られます。

::sample audit-event-response

`metadata`は、`Invited member`や`Previous role`のような読みやすいキーを使い、そのアクションに関連するキーだけが含まれます。キーがない場合も想定して読み取ってください。

このエンドポイントでも`organizationId`を使えます。存在しないイベントと範囲外のイベントは、どちらも`404`を返します。そのため、`404`は何も起きなかったことの証明にはなりません。

## 定期的に実行する {#run-it-on-a-schedule}

毎晩エクスポートする場合は、実行の間でカーソルを保存するのではなく、開始と終了の決まった期間を指定してください。カーソルは、発行されたときと同じフィルターでのみ有効です。

::sample usage-for-one-day

`to`の時刻は含まれないため、連続する期間をつなげても、境界の行が二重に数えられることはありません。

監査ログには別の方法もあります。最新のエントリから始め、すでに保存した`eventId`に到達したらページ送りを止めます。

メンバーのエンドポイントには期間の指定がありません。実行のたびにすべてのページを取得し、前回のスナップショットを置き換えます。時間による変化を追うには、実行ごとのコピーを保存して比較してください。

## エラーとレート制限 {#errors-and-rate-limits}

各エンドポイントは、APIプロジェクトごとに10秒あたり10リクエストまで受け付け、それを超えると`429 Too Many Requests`を返します。ページの間に短い待ち時間を入れると、上限内に収まります。

| ステータス | 意味 |
| - | - |
| `400` | `from`、`to`、`cursor`、`actions`、`workspaceIds`、`organizationId`、`actorEmails`の検証エラー。または、リンクされたアカウントがない、複数の組織がリンクされているのに`organizationId`がない、ワークスペースが範囲外である。 |
| `401` | APIキーがない、または無効である。組織がエンタープライズプランではない。リンクされたアカウントに組織のワークスペースがない。または、`organizationId`がこのプロジェクトにリンクされていない。 |
| `404` | 監査ログのエントリが存在しない、またはリンクされたワークスペースから見えない。詳細エンドポイントのみ。 |
| `429` | レート制限を超えた。 |

[エラーの処理](/errors/errors)の説明に従うと、定期エクスポートで`429`が発生しても、1日分のデータを失わずに済みます。
