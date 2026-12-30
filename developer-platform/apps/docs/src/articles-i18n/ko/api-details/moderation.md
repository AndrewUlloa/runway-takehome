---
outdated: true
title: 콘텐츠 검토
summary: Runway는 모든 프롬프트, 이미지, 동영상을 확인합니다. 차단된 요청이 너무 많으면 계정이 정지될 수 있습니다.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: SAFETY 코드 찾아보기
  - /policies/warnings-and-appeals: 정지되었을 때 할 일
  - /policies/usage-rules: 모델에 따라 다른 규칙
---

## 규칙 {#the-rule}

요청에 담긴 모든 것과 결과를 확인합니다. [차단하는 것](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)의 목록은 Runway 고객센터에 있습니다.

## 차단되면 생기는 일 {#what-happens}

- 작업이 `FAILED`로 끝나고 `failureCode`가 `SAFETY`로 시작합니다.
- 차단된 프롬프트나 파일에도 크레딧이 사용됩니다.
- 같은 요청은 또 차단되므로 다시 시도하지 마세요.
- 차단된 요청이 많으면 계정이 정지될 수 있습니다.

## 계정 보호하기 {#protect-your-account}

앱에서 사람들이 프롬프트를 쓴다면 그 때문에 계정이 정지될 수 있습니다. 넘기기 전에 보낸 내용을 확인하세요.

1. 모든 프롬프트와 이미지를 원하는 검토 서비스로 확인하세요.
2. Runway가 요청을 차단하면 그 사람에게 내용을 바꿔 달라고 하세요.
3. 사용자별로 차단 횟수를 세고, 계속 시도하는 사람은 막으세요.

## 유명인 허용하기 {#allow-public-figures}

이미지와 동영상 요청은 자동으로 검사됩니다. 알아볼 수 있는 유명인에 대한 검사를 완화하려면 `contentModeration`의 `publicFigureThreshold`를 `low`로 설정하세요. 다른 검사는 그대로 유지됩니다.

## 재검토 요청하기 {#ask-for-a-review}

계정이 정지되었다면 [재검토를 요청하세요](/policies/warnings-and-appeals). 로그인에 쓰는 이메일 주소로 보내세요.
