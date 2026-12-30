---
title: 워크스페이스 사용량, 멤버, 감사 로그 내보내기
summary: 조직이 관리하는 Runway 웹 앱 워크스페이스의 생성별 크레딧 사용량, 멤버 스냅샷, 감사 로그 기록을 가져오세요. 비용 배분, 좌석 정산, 감사 파이프라인, 보안 검토에 API를 활용하세요.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: 대신 API 사용량 보고서 만들기
  - /guides/enterprise: 이용 권한 받기
  - /errors/errors: 429 처리하기
---

> [!NOTE] 엔터프라이즈 플랜 전용
> 이 엔드포인트는 엔터프라이즈 플랜을 사용하는 조직에서만 작동합니다. 다른 프로젝트의 요청은 `401`을 반환합니다.

네 개의 엔드포인트가 API 프로젝트에 연결된 Runway 웹 앱 워크스페이스에 대해 보고합니다. 생성마다 사용된 크레딧이 담긴 행 하나, 멤버마다 역할과 상태가 담긴 행 하나, 그리고 감사 로그 항목을 목록으로 또는 전체 세부 정보와 함께 하나씩 제공합니다.

일반적인 사용 이유는 다음과 같습니다.

* 크레딧을 사용한 고객이나 비용 센터에 비용을 배분합니다.
* 누가 좌석을 보유하고 있는지 확인하고, 접근 권한을 회수했어야 할 사람을 찾아냅니다.
* 이미 운영 중인 로그 및 보안 도구에 감사 이벤트를 공급합니다.
* 보안 검토를 위해 Runway 활동의 전체 기록을 가져옵니다.

한 번만 확인하면 된다면 웹 앱을 사용하세요. [Enterprise Analytics](https://help.runwayml.com/hc/en-us/articles/27339017751699-Enterprise-Analytics)와 [Enterprise Audit Logs](https://help.runwayml.com/hc/en-us/articles/53089650822803-Enterprise-Audit-Logs) 모두 화면에서 필터링하고 CSV로 내보낼 수 있습니다. API는 사람의 개입 없이 무언가를 계속 동기화하기 위한 것입니다.

`/v1/organization/usage`는 다릅니다. 이 API 프로젝트가 자체 호출에 사용한 양을 보고합니다. 웹 앱 크레딧과 API 크레딧은 [별도로 관리](https://help.runwayml.com/hc/en-us/articles/50683115755155-Runway-API-FAQs)됩니다. API 지출에 라벨을 지정하고 팀이나 캠페인별로 나누려면 [요청 태그](/usage/request-tags)를 참고하세요.

> [!NOTE] 팁
> 정확한 매개변수 및 필드 정의는 [API 레퍼런스](/api)를 참고하세요.

## 시작하기 전에 {#before-you-start}

API 프로젝트를 [Runway 계정에 연결](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts)해야 합니다. 개발자 포털의 Manage → Connections에서 일회용 코드를 생성한 다음 웹 앱에 붙여 넣으세요.

API 프로젝트가 읽을 수 있는 범위는 연결을 만든 주체에 따라 정해집니다.

* 개인이 만든 연결은 그 사람이 [관리자](https://help.runwayml.com/hc/en-us/articles/43200006470163-Role-permissions-table)인 모든 조직 워크스페이스를 포함합니다.
* 워크스페이스로 활동하는 동안 만든 연결은 그 워크스페이스 하나만 포함합니다.

API에서는 이 범위를 넓힐 수 없습니다. 연결이 없으면 요청은 `400`과 `No workspace is linked to this API project.`로 실패합니다.

모든 요청에는 표준 헤더가 필요합니다.

```sh 헤더
Authorization: Bearer $RUNWAYML_API_SECRET
X-Runway-Version: 2024-11-06
```

## 한 달간의 크레딧 사용량 내보내기 {#export-a-month-of-credit-usage}

`/v1/organization/webapp/usage`는 생성마다 하나의 행을 최신순으로 반환합니다. 여기서는 `from`과 `to`가 모두 필수입니다. `from`은 포함되고 `to`는 포함되지 않습니다.

::sample month-of-usage

**Node**

이를 위한 타입 지정 메서드가 있는 SDK는 없으므로 클라이언트의 일반 `get`을 사용하세요.

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const page = await client.get('/v1/organization/webapp/usage', {
  query: { from: '2026-01-01T00:00:00Z', to: '2026-02-01T00:00:00Z' },
});
```

각 행은 누가 무엇을 어디에서 얼마의 비용으로 생성했는지 알려 줍니다.

::sample workspace-usage-response

몇 가지 필드는 주의가 필요합니다.

* `transactionId`는 행마다 고유하고 요청 간에 변하지 않으므로, 가져온 범위가 겹칠 때 중복을 제거하는 데 사용하세요.
* `taskId`는 행이 속한 생성입니다. 청구와 그 환불은 같은 값을 공유하며, 생성이 없는 App Studio 사용량의 경우 `null`입니다.
* `type`은 `charge` 또는 `refund`입니다. 환불은 `credits`가 음수인 별도의 행이므로 `credits`를 합산하면 환불이 상쇄됩니다.
* `email`은 해당 사용자의 계정이 영구 삭제되면 비워지므로 보고서의 키로 `userId`를 사용하세요.
* `timestamp`는 생성이 청구된 시점으로, 청구서와 대조할 때 기준이 됩니다.
* `unit`은 항상 `credits`입니다.

`status`, `outputType`, `outputCount`는 청구 시점이 아니라 요청한 시점의 생성 상태를 나타내므로, `status`는 가져올 때마다 달라질 수 있습니다. 행을 저장한다면 `transactionId`를 기준으로 upsert하세요. 환불 행에도 생성의 `status`가 담기므로 환불이 생성 실패를 의미하지는 않습니다. `outputCount`는 나중에 삭제된 것을 포함해 생성이 반환한 파일 수이며, 실행 중이거나 실패한 후처럼 반환한 것이 없으면 `0`입니다. `taskId`가 `null`이거나 생성이 더 이상 존재하지 않으면 세 필드 모두 `null`이며, 유형이 기록되지 않은 경우에도 `outputType`은 `null`입니다. `status`와 `outputType`이 가질 수 있는 값은 [API 레퍼런스](/api)에 나와 있습니다.

`projectId`와 `projectName`은 생성이 이루어진 웹 앱 프로젝트를 나타냅니다. 이는 API 프로젝트가 아니라 워크스페이스 안의 프로젝트입니다. 행에 프로젝트가 기록되지 않은 경우 둘 다 `null`이며, 프로젝트 밖에서 한 작업, App Studio 사용량, 프로젝트 추적이 도입되기 전(2026년 5월 말~8월 중순)에 만든 생성이 여기에 해당합니다. `projectName`은 프로젝트의 현재 이름이므로 `projectId`로 그룹화하세요. 보관되거나 삭제된 프로젝트도 두 값을 유지합니다.

이는 요약이 아니라 원시 행입니다. 집계 엔드포인트는 없으며, 워크스페이스별 크레딧이나 월간 활성 사용자 같은 합계는 직접 계산해야 합니다. 아래 비용 배분 예제가 바로 그 작업을 합니다.

## 모든 행을 페이지별로 가져오기 {#page-through-every-row}

세 개의 목록 엔드포인트는 모두 `data`, `hasMore`, `nextCursor`라는 같은 형식을 사용합니다. `limit`은 1~100을 받으며 기본값은 50입니다. 다음 페이지를 가져오려면 같은 필터와 함께 `nextCursor`를 `cursor`로 보내세요. 커서는 내용을 해석하지 말고 그대로 전달하세요. `hasMore`가 `false`이고 `nextCursor`가 `null`이면 완료된 것입니다.

::sample roll-up-usage

사용량이 많은 달에는 행이 수천 개에 이르므로 아래의 속도 제한에 유의하세요.

## 특정 워크스페이스에 대해 보고하기 {#report-on-specific-workspaces}

세 개의 목록 엔드포인트 모두에서 두 가지 선택 필터를 사용할 수 있습니다. `workspaceIds`는 쉼표로 구분된 ID를 최대 50개까지 받으며, 기본값은 연결된 계정이 관리하는 모든 워크스페이스입니다. 범위를 벗어난 ID가 있으면 요청 전체가 `400`으로 실패하므로, 오타로 인해 보고서 범위가 조용히 좁아지는 일이 없습니다. `organizationId`는 [조직](https://help.runwayml.com/hc/en-us/articles/40261817303699-Organization-spaces-for-Enterprise)을 선택하며, 연결된 조직이 하나면 선택 사항이고 여러 개면 필수입니다. 세 가지 목록 요청 중 어디에든 추가할 수 있습니다.

::sample usage-for-workspaces

## 비용 배분을 위해 사용량 집계하기 {#roll-usage-up-for-chargeback}

모든 행에 `workspaceId`와 `credits`가 있으므로, 비용 배분 보고서는 이미 가져온 행을 그룹화하기만 하면 됩니다.

이렇게 하면 청구 기준이 되는 수치를 얻을 수 있습니다.

::sample usage-totals-response

프로젝트별로 나누려면 `projectId`, 사람별로 나누려면 `email`, 지출이 어디로 가는지 보려면 `tool`로 그룹화하세요. 엔터프라이즈 크레딧은 [하나의 공유 풀](https://help.runwayml.com/hc/en-us/articles/32117491177619-Enterprise-Credits)에서 나오며, 어떻게 나눌지는 직접 정하면 됩니다.

## 워크스페이스 멤버의 스냅샷 만들기 {#take-a-snapshot-of-workspace-members}

`/v1/organization/webapp/members`는 워크스페이스별로 사람마다 하나의 행을 반환합니다. 현재 멤버, 대기 중인 초대, 제거된 멤버가 포함됩니다. 호출한 시점의 각 워크스페이스 상태를 나타내므로 `from`이나 `to`가 없습니다.

::sample member-snapshot

각 행은 그 사람이 누구인지, 어떤 워크스페이스에 대한 행인지, 역할이 무엇인지, 아직 멤버인지를 알려 줍니다.

::sample workspace-members-response

`status`와 `deactivationReason`을 함께 보면 각 멤버십의 상태를 알 수 있습니다.

| `status` | `deactivationReason` | 의미 |
| - | - | - |
| `active` | `null` | 워크스페이스의 멤버. |
| `invited` | `null` | 초대되었지만 아직 수락하지 않음. |
| `deactivated` | `removed` | 멤버였다가 워크스페이스에서 제거됨. |
| `deactivated` | `invite_ended` | 초대가 거절되었거나 취소됨. 두 경우는 같은 방식으로 기록됩니다. |
| `deactivated` | `suspended` | 해당 사용자의 Runway 계정이 정지됨. |

몇 가지 필드는 주의가 필요합니다.

* 여러 워크스페이스에 속한 사람은 워크스페이스마다 하나의 행이 있습니다. 인원을 세려면 `userId`로, `userId`가 없는 초대는 `email`로 그룹화하세요.
* `membershipId`는 행마다 고유하고 요청 간에 변하지 않으므로 저장된 행을 업데이트하는 데 사용하세요.
* `userId`는 아직 Runway 계정이 없는 이메일로 보낸 초대의 경우 `null`입니다. 그 외에는 보고서의 키로 사용하세요. 이메일이 바뀌어도 그대로 유지됩니다.
* `role`은 `viewer`, `editor`, `admin` 또는 `non-generating-admin`(Billing Admin)입니다.
* Runway 계정이 삭제된 사람은 제외됩니다.

`deprovisionedAt`은 멤버십이 끝난 대략적인 시점, 즉 마지막으로 변경된 시점입니다. 정지된 계정을 포함해 멤버십이 끝나지 않은 동안에는 `null`입니다. `lastActiveDate`는 그 사람이 어느 워크스페이스에서든 Runway를 마지막으로 사용한 UTC 날짜이므로 `deprovisionedAt`보다 늦을 수 있습니다. 로그인 시각이 아니라 날짜입니다. 정확한 로그인은 `UserLogin`과 `SSOLogin` 감사 이벤트에서 확인하세요. 초대를 수락한 적이 없거나 기록된 활동이 없는 사람의 `lastActiveDate`는 `null`입니다.

행은 `membershipId` 순으로 정렬됩니다.

## 감사 로그 읽기 {#read-the-audit-log}

`/v1/organization/webapp/audit_logs`는 관리자가 Organization Settings → Audit Logs에서 보는 것과 같은 이벤트를 최신순으로, 같은 형식과 필터로 반환합니다. 여기서는 `from`과 `to`가 선택 사항입니다. 둘 다 생략하면 전체 기록을 거슬러 올라갑니다.

이 엔드포인트에만 있는 필터가 두 가지 있습니다. `actions`는 최대 50개의 감사 작업을 받으며 지원되지 않는 값은 `400`으로 거부합니다. `actorEmails`는 최대 50개의 이메일을 받으며, Runway가 인식하지 못하는 주소는 오류가 아니라 빈 페이지를 반환합니다.

지원되는 작업에는 로그인 및 SSO 프로비저닝, 멤버십 변경, 에셋 및 공유 활동, 청구 이벤트가 있으며 `AssetDownloaded`와 `CreditsTransferred`도 포함됩니다. 허용되는 모든 값은 [API 레퍼런스](/api)에 나와 있습니다.

::sample audit-log-filter

::sample audit-log-response

`actorUsername`과 `actorEmail`은 둘 다 `null`일 수 있으므로 행위자를 식별하는 데 의존하지 마세요. `actorDeleted`는 그 사람이 이후 삭제되었음을 의미합니다.

## 이벤트 하나의 전체 세부 정보 가져오기 {#get-the-full-detail-for-one-event}

이벤트 하나에 대해 기록된 모든 내용을 보려면 `eventId`로 가져오세요.

::sample audit-log-event

목록의 필드에 더해 작업별 `metadata`와 조사에 필요한 요청 세부 정보를 얻을 수 있습니다.

::sample audit-event-response

`metadata`는 `Invited member`, `Previous role`처럼 읽기 쉬운 키를 사용하며 해당 작업과 관련된 키만 나타나므로, 키가 없을 수 있다고 가정하고 읽으세요.

이 엔드포인트도 `organizationId`를 받습니다. 존재하지 않는 이벤트와 범위를 벗어난 이벤트는 모두 `404`를 반환하므로, `404`가 아무 일도 없었다는 증거는 아닙니다.

## 일정에 따라 실행하기 {#run-it-on-a-schedule}

매일 밤 내보내려면 실행 사이에 커서를 저장하지 말고 시작과 끝이 정해진 기간을 요청하세요. 커서는 발급될 때 사용한 필터와 함께할 때만 유효합니다.

::sample usage-for-one-day

`to`는 포함되지 않으므로 연속된 기간이 맞닿아도 경계의 행이 중복 집계되지 않습니다.

감사 로그는 다른 방식도 가능합니다. 최신 항목부터 시작하여 이미 저장한 `eventId`에 도달하면 페이지 넘기기를 멈추세요.

멤버 엔드포인트에는 기간이 없습니다. 실행할 때마다 모든 페이지를 가져와 이전 스냅샷을 교체하세요. 시간에 따른 변화를 추적하려면 실행마다 사본을 보관하고 비교하세요.

## 오류 및 속도 제한 {#errors-and-rate-limits}

각 엔드포인트는 API 프로젝트당 10초에 10개의 요청을 허용하며, 그 이후에는 `429 Too Many Requests`로 응답합니다. 페이지 사이에 잠시 대기하면 페이지를 반복해 가져와도 제한을 넘지 않습니다.

| 상태 | 의미 |
| - | - |
| `400` | `from`, `to`, `cursor`, `actions`, `workspaceIds`, `organizationId` 또는 `actorEmails`의 유효성 검사 실패. 연결된 계정이 없거나, 여러 조직이 연결되어 있는데 `organizationId`가 없거나, 워크스페이스가 범위를 벗어난 경우도 해당합니다. |
| `401` | API 키가 없거나 유효하지 않음, 엔터프라이즈 플랜이 아닌 조직, 조직 워크스페이스가 없는 연결된 계정, 또는 이 프로젝트에 연결되지 않은 `organizationId`. |
| `404` | 감사 로그 항목이 존재하지 않거나 연결된 워크스페이스에서 볼 수 없음. 세부 정보 엔드포인트에만 해당합니다. |
| `429` | 속도 제한 초과. |

[오류 처리](/errors/errors) 안내를 따르면 예약된 내보내기에서 가끔 `429`가 발생해도 하루치 데이터를 잃지 않습니다.
