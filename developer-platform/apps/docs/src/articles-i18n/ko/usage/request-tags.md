---
outdated: true
title: 요청 태그
summary: 헤더로 요청에 라벨을 붙이고 팀, 환경, 캠페인별로 크레딧을 나누세요.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: 그 밖에 지켜볼 것
  - /usage/workspace-reporting: 대신 Runway 앱 보고서 만들기
---

## 요청에 태그 붙이기 {#tag-a-request}

`X-Runway-Tags`에 태그를 쉼표로 구분해 최대 10개까지 넣으세요. 태그는 `campaign-q4` 같은 한 단어이거나 `team:growth` 같은 키와 값입니다.

::sample tag-a-request

앱이 보내는 모든 요청에 태그를 붙이려면 클라이언트를 만들 때 헤더를 한 번 설정하세요. Python에서는 `default_headers`, Node에서는 `defaultHeaders`를 씁니다. 개별 요청의 헤더는 이를 대체하므로 유지할 태그를 다시 적으세요.

> [!WARNING] 개인 정보는 빼세요
> 태그는 보고서에 표시됩니다. 이름, 이메일 주소 등 개인을 식별할 수 있는 내용은 넣지 마세요.

## 태그 규칙 {#rules-for-tags}

| | |
| --- | --- |
| 문자 | 영문자, 숫자, `_` `-` `.` `/` `:` |
| 길이 | 태그마다 64자, 헤더 전체 1,024자 |
| 대문자 | 구분하지 않습니다. Runway는 태그를 소문자로 저장합니다. |
| 키와 값 | 첫 번째 콜론에서 나눕니다. `region:us:west`의 값은 `us:west`입니다 |

규칙에 어긋나는 태그가 있으면 `400`이 반환되고 아무것도 생성되지 않습니다.

태그는 모델 호출, Model Routers, Recipes, Characters 세션과 동영상, 목소리, Workflows에서 작동합니다. Workflow에 태그를 한 번 붙이면 실행 중의 모든 생성에 붙습니다.

## 사용량 나누기 {#split-your-usage}

`tags`로 필터링하고 `groupBy`로 나눠 사용량을 요청하세요. 다음 예시는 프로덕션만 남긴 다음 팀별로 나눕니다.

::sample usage-by-tag

::sample usage-by-tag-response

태그가 `null`인 크레딧에는 `team` 태그가 없었습니다. 그날 쓴 것보다 Runway가 돌려준 크레딧이 많으면 값이 음수일 수 있습니다.

- **`tags`** 필드는 나열한 태그를 모두 가진 요청만 남깁니다.
- **`groupBy: "tag"`** 값은 태그마다 합계를 줍니다. 태그가 세 개인 요청은 세 번 계산되므로 합계를 서로 더하지 마세요.
- **`groupBy: "tag:team"`** 값은 `team` 태그를 기준으로 각 요청을 한 번만 셉니다.

응답은 최대 90일을 포함하며 한 시간마다 갱신됩니다.

## 코드 없이 {#without-code}

개발자 포털의 사용량 페이지에서 키, 모델, 태그로 필터링하고 보이는 내용을 CSV로 내보낼 수 있습니다.
