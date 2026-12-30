---
title: リクエストのタグ
summary: X-Runway-Tagsで生成リクエストにラベルを付け、そのタグでこのプロジェクトのクレジット使用量を絞り込んだり、内訳を確認したりできます。
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: ほかに注目するもの
  - /usage/workspace-reporting: 代わりにRunwayアプリのレポートを作る
---

リクエストで`X-Runway-Tags`を送ると、消費するクレジットにラベルを付けられます。その後、[`POST /v1/organization/usage`](/api/query-usage)をラベルで絞り込んで内訳を確認できます。開発者ポータルの[Usageページ](/console/usage)でも同じことができます。

タグには、チーム、環境、キャンペーン、顧客のプロジェクトなど、すでに集計に使っている分類を使います。

> [!WARNING] 注意
> タグは生成とともに保存され、使用状況レポートと開発者ポータルに表示されます。氏名やメールアドレスなど、エンドユーザーの個人データは含めないでください。

> [!NOTE] ヒント
> ヘッダーとフィールドの正確な定義は、[APIリファレンス](/api)をご覧ください。

## リクエストにタグを付ける {#tag-a-request}

ヘッダーは、最大10個のタグをカンマで区切ったリストです。各タグは、単純なラベル（`campaign-q4`）か、`key:value`のペア（`team:growth`）です。ペアは最初のコロンで分割されるため、`region:us:west`はキーが`region`、値が`us:west`になります。

タグは大文字と小文字を区別せず、小文字で保存されます。カンマの前後の空白は無視され、重複したタグは1回だけ保存されます。各タグは最大64文字で、英字、数字、`_`、`-`、`.`、`/`、`:`を使えます。`key:value`のタグには、キーと値の両方が必要です。ヘッダー全体は最大1,024文字です。このルールに合わないタグがあると、生成が始まる前に`400`でリクエストが拒否されます。

このヘッダーは、処理を開始するリクエストに適用されます。モデルの直接呼び出し、[Model Router](/model-routers)の呼び出し、[レシピ](/recipes)、キャラクターの動画とリアルタイムセッション、声の作成、[ワークフロー](/workflows)の実行です。

::sample tag-a-request

1つのクライアントからのすべての呼び出しに同じタグを付けるには、クライアントの作成時にヘッダーを設定します。Nodeでは`defaultHeaders`、Pythonでは`default_headers`です。リクエストごとの`X-Runway-Tags`の値は、その呼び出しで既定値を置き換えるため、残したいタグは改めて指定してください。

## ワークフローの実行 {#workflow-runs}

`POST /v1/workflows/{id}`に付けたタグは、その実行で始まるすべての生成にコピーされます。タグは実行に一度付けるだけです。[ワークフローを実行する](/workflows/running)をご覧ください。

## 使用量を絞り込み、グループ化する {#filter-and-group-usage}

`POST /v1/organization/usage`は、最大90日間の、このプロジェクトのクレジット使用量をモデル別、日別に返します。合計値は、APIのプロジェクトが消費したものです。ウェブアプリのワークスペースの使用量は、別のエクスポートです。[ワークスペースのレポート](/usage/workspace-reporting)をご覧ください。`startDate`と`beforeDate`はUTCの日付で、`beforeDate`の日は含まれません。使用量は1時間ごとに更新されるため、直近の利用はまだ表示されない場合があります。

タグを扱うフィールドは2つあります。`tags`は、指定したすべてのタグ（最大10個、大文字と小文字の区別なし）が付いた生成だけを集計します。`groupBy`も大文字と小文字を区別せず、同じ生成について、合計の`results`と並べて`resultsByTag`という内訳を追加します。

* `"tag"`は、タグごとに1つのグループを作ります。複数のタグが付いた生成はそれぞれのタグで集計されるため、グループの合計が`results`を上回ることがあります。
* `"tag:team"`（キーは任意）は、そのキーの値ごとに1つのグループを作ります。各生成は、`team:<value>`のタグで1回だけ集計されます。1つの生成に同じキーの値が2つある場合は、アルファベット順で最初の値で1回だけ集計されます。そのキーのタグがない生成は、`"tag": null`として報告されます。

`tags`または`groupBy`を設定すると、レスポンスにも`tags`が含まれます。これは、期間内の使用量に付いたタグをアルファベット順に並べたもので、クレジットの多いものから最大1,000個です。このリストは期間全体を対象とし、`tags`の絞り込みに含まれないタグも入るため、ほかに何が使われたかを確認できます。`amount`は、その日のそのタグの正味のクレジットで、返金が請求を上回ると負の値になります。

`tags`は、指定したすべてのタグが付いた生成だけを残します。`team:growth,env:prod,campaign-q4`のタグが付いた生成は、`["team:growth", "env:prod"]`に一致します。次のクエリは、本番環境の使用量に絞り、そのクレジットを`team`キーで分けます。

::sample usage-by-tag

**Node**

公開中のSDKでは、`retrieveUsage()`の型に`startDate`と`beforeDate`が含まれます。次のSDKのリリースで`tags`と`groupBy`が追加されるまでは、ボディを直接送信してください。

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const usage = await client.post('/v1/organization/usage', {
  body: {
    startDate: '2026-11-01',
    beforeDate: '2026-12-01',
    tags: ['env:prod'],
    groupBy: 'tag:team',
  },
});
```

**Python**

`extra_body`は送信するJSONにそのまま統合されるため、フィールド名はリクエストボディと同じ表記（`groupBy`）にしてください。

```python Python
from runwayml import RunwayML

client = RunwayML()

usage = client.organization.retrieve_usage(
    start_date="2026-11-01",
    before_date="2026-12-01",
    extra_body={
        "tags": ["env:prod"],
        "groupBy": "tag:team",
    },
)
```

::sample usage-by-tag-response

`team:growth`と`team:brand`は、そのキーが付いた本番環境の生成です。`null`のグループは、`team`タグのない本番環境の使用量です。絞り込んだ`results`の合計だけが必要な場合は、`groupBy`を省略します。タグなしのものも含め、期間内のすべての生成が必要な場合は、`tags`を省略します。

## 開発者ポータルで確認する {#in-the-developer-portal}

[Usageページ](/console/usage)では、APIキー、モデル、タグで絞り込み、グラフを合計、モデル、タグ、または1つのタグのキーでグループ化できます。グラフとCSVのエクスポートは、その選択に従います。元になるクレジット使用量は、`POST /v1/organization/usage`と同じです。
