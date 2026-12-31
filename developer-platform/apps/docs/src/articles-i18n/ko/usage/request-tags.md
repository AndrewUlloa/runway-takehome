---
title: 요청 태그
summary: X-Runway-Tags로 생성 요청에 라벨을 지정하고, 해당 태그로 이 프로젝트의 크레딧 사용량을 필터링하거나 세분화하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: 그 밖에 지켜볼 것
  - /usage/workspace-reporting: 대신 Runway 앱 보고서 만들기
---

요청에 `X-Runway-Tags`를 보내면 사용되는 크레딧에 라벨이 지정됩니다. 그런 다음 해당 라벨로 [`POST /v1/organization/usage`](/api/query-usage)를 필터링하고 세분화하거나, 개발자 포털의 [Usage 페이지](/console/usage)에서 같은 작업을 할 수 있습니다.

팀, 환경, 캠페인, 고객 프로젝트처럼 이미 정산에 사용하는 기준으로 태그를 사용하세요.

> [!WARNING] 주의
> 태그는 생성과 함께 저장되며 사용량 보고서와 개발자 포털에 표시됩니다. 이름이나 이메일 주소 같은 최종 사용자의 개인 데이터는 넣지 마세요.

> [!NOTE] 팁
> 정확한 헤더 및 필드 정의는 [API 레퍼런스](/api)를 참고하세요.

## 요청에 태그 붙이기 {#tag-a-request}

헤더는 최대 10개의 태그를 쉼표로 구분한 목록입니다. 각 태그는 단순 라벨(`campaign-q4`) 또는 `key:value` 쌍(`team:growth`)입니다. 쌍은 첫 번째 콜론에서 나뉘므로 `region:us:west`는 키가 `region`이고 값이 `us:west`입니다.

태그는 대소문자를 구분하지 않으며 소문자로 저장됩니다. 쉼표 주변의 공백은 무시되고, 반복된 태그는 한 번만 저장됩니다. 각 태그는 최대 64자이며 문자, 숫자, `_`, `-`, `.`, `/`, `:`를 사용할 수 있습니다. `key:value` 태그에는 키와 값이 모두 필요합니다. 전체 헤더는 최대 1,024자입니다. 이 규칙을 벗어난 태그가 있으면 생성이 시작되기 전에 `400`으로 요청이 거부됩니다.

이 헤더는 작업을 시작하는 요청에 적용됩니다. 직접 모델 호출, [Model Router](/model-routers) 호출, [레시피](/recipes), 캐릭터 동영상 및 실시간 세션, 목소리 생성, [워크플로](/workflows) 실행이 해당됩니다.

::sample tag-a-request

한 클라이언트의 모든 호출에 같은 태그를 넣으려면 클라이언트를 생성할 때 헤더를 설정하세요. Node에서는 `defaultHeaders`, Python에서는 `default_headers`입니다. 요청별 `X-Runway-Tags` 값은 해당 호출에서 기본값을 대체하므로, 그 요청에도 유지하려는 태그는 다시 적으세요.

## 워크플로 실행 {#workflow-runs}

`POST /v1/workflows/{id}`의 태그는 해당 실행이 시작하는 모든 생성에 복사됩니다. 실행에 한 번만 태그를 지정하세요. [워크플로 실행하기](/workflows/running)를 참고하세요.

## 사용량 필터링 및 그룹화하기 {#filter-and-group-usage}

`POST /v1/organization/usage`는 최대 90일 기간에 대해 이 프로젝트의 크레딧 사용량을 모델별, 일별로 반환합니다. 이 합계는 API 프로젝트가 사용한 것입니다. 웹 앱 워크스페이스 사용량은 별도의 내보내기입니다. [워크스페이스 보고서](/usage/workspace-reporting)를 참고하세요. `startDate`와 `beforeDate`는 UTC 날짜이며 `beforeDate`는 포함되지 않습니다. 사용량은 매시간 업데이트되므로 최근 활동이 아직 나타나지 않을 수 있습니다.

태그를 읽는 필드는 두 가지입니다. `tags`는 나열된 모든 태그(최대 10개, 대소문자 구분 없음)가 있는 생성만 집계합니다. `groupBy`도 대소문자를 구분하지 않으며, 같은 생성에 대해 `results` 합계 옆에 `resultsByTag` 세부 내역을 추가합니다.

* `"tag"`는 태그마다 하나의 버킷을 만듭니다. 태그가 여러 개인 생성은 각 태그에 집계되므로 버킷의 합계가 `results`보다 클 수 있습니다.
* `"tag:team"`(모든 키 가능)은 해당 키의 값마다 하나의 버킷을 만듭니다. 각 생성은 `team:<value>` 태그 아래에 한 번만 집계됩니다. 한 생성에 같은 키의 값이 두 개 있으면 알파벳순으로 첫 번째 값에 한 번 집계됩니다. 해당 키의 태그가 없는 생성은 `"tag": null`로 보고됩니다.

`tags`나 `groupBy`를 설정하면 응답에도 `tags`가 포함됩니다. 이는 해당 기간의 사용량에 있는 태그를 알파벳순으로 정렬한 것으로, 크레딧이 가장 많은 최대 1,000개입니다. 이 목록은 기간 전체를 다루며 `tags` 필터에 없는 태그도 포함하므로 다른 어떤 태그가 사용되었는지 볼 수 있습니다. `amount`는 해당 날짜에 그 태그의 순 크레딧이며, 환불이 청구보다 많으면 음수입니다.

`tags`는 나열된 모든 태그가 있는 생성을 유지합니다. `team:growth,env:prod,campaign-q4` 태그가 지정된 생성은 `["team:growth", "env:prod"]`와 일치합니다. 다음 쿼리는 프로덕션 사용량만 남긴 다음 해당 크레딧을 `team` 키로 나눕니다.

::sample usage-by-tag

**Node**

배포된 SDK의 `retrieveUsage()` 타입에는 `startDate`와 `beforeDate`가 있습니다. 다음 SDK 릴리스에서 `tags`와 `groupBy`가 추가될 때까지는 본문을 직접 전송하세요.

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

`extra_body`는 전송되는 JSON에 병합되므로 필드 이름을 요청 본문과 같게(`groupBy`) 지정하세요.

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

`team:growth`와 `team:brand`는 해당 키가 있는 프로덕션 생성입니다. `null` 버킷은 `team` 태그가 없는 프로덕션 사용량입니다. 필터링된 `results` 합계만 원하면 `groupBy`를 생략하세요. 태그가 없는 것을 포함해 기간 내 모든 생성을 원하면 `tags`를 생략하세요.

## 개발자 포털에서 확인하기 {#in-the-developer-portal}

[Usage 페이지](/console/usage)에서는 API 키, 모델, 태그로 필터링하고 차트를 합계, 모델, 태그 또는 하나의 태그 키로 그룹화할 수 있습니다. 차트와 CSV 내보내기는 해당 선택을 따릅니다. `POST /v1/organization/usage`와 같은 크레딧 사용량을 읽습니다.
