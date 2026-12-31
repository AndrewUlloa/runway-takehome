---
title: 콘텐츠 검수 시스템
summary: API 사용 시 적용되는 Runway의 콘텐츠 검수에 대해 알아보세요. 안전 가이드라인, 검수 정책, 책임 있는 AI 사용을 위한 모범 사례를 설명합니다.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: SAFETY 코드 찾아보기
  - /policies/warnings-and-appeals: 정지되었을 때 할 일
  - /policies/usage-rules: 모델에 따라 다른 규칙
---

Runway는 플랫폼의 안전을 중요하게 생각합니다. 따라서 일부 API 요청은 검수를 거쳐 차단될 수 있습니다.

검수에 걸리는 요청이 너무 많으면 계정이 정지됩니다. 정지를 피하려면 필요한 경우 API를 호출하기 전에 자체 검수 단계를 추가하세요.

## 신뢰와 안전에 대한 접근 방식 {#approach-to-trust-safety}

도움말 센터의 [신뢰와 안전에 대한 접근 방식](https://help.runwayml.com/hc/en-us/articles/17944787368595-Runway-s-approach-to-trust-safety)을 참고하세요.

### 검수 대상 콘텐츠 범주 {#moderated-content-categories}

도움말 센터의 [콘텐츠 검수 FAQ 가이드](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)를 참고하세요.

### 검수 대상 콘텐츠 유형 {#moderated-content-types}

Runway 검수는 요청의 모든 요소를 평가합니다. 즉, 이미지나 텍스트 프롬프트 중 어느 하나만 위반해도 요청이 검수에 걸릴 수 있습니다.

## 검수의 영향 {#moderation-implications}

### 권장 검수 방식 {#recommended-moderation-approach}

[차단하는 범주](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)를 검토하여 자체 검수가 필요한지, 필요하다면 어떤 유형이 필요한지 결정하는 것이 좋습니다.

각 API 호출에는 기본적으로 `auto` 검수 수준이 적용됩니다. 알아볼 수 있는 유명인이 포함된 생성을 덜 엄격하게 막으려면 이미지 또는 동영상 생성 API 요청에 `contentModeration` 객체를 추가하세요. 자세한 내용은 [API 레퍼런스](/api/image-to-video)를 참고하세요.

### 검수에 걸린 생성의 비용 {#cost-of-moderated-generations}

검수에 걸린 생성에도 성공한 생성과 동일한 크레딧이 청구됩니다.

### 계정 정지 {#account-suspension}

검수에 걸리는 요청이 너무 많으면 계정이 정지됩니다. [계정 정지에 대한 이의 신청은 여기](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension)에서 할 수 있습니다. 반드시 개발자 포털 로그인에 연결된 이메일 계정으로 보내세요.

## 검수 시 API 응답 {#moderation-api-responses}

요청이 검수에 걸리면 작업 상태 응답에 `"status":"FAILED"`가 반환됩니다.

검수에 관한 추가 정보는 `"failure"` 및 `"failureCode"` 필드에 표시됩니다.
