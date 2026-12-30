---
outdated: true
title: API 사용하기
summary: 모든 생성은 같은 세 단계를 따릅니다. 요청을 보내고, 작업을 기다리고, 파일을 다운로드하세요.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: 작업 상태별 의미
  - /assets/inputs: 보낼 수 있는 파일과 크기
  - /api-details/sdks: 메서드 하나로 결과 기다리기
---

## 요청의 작동 방식 {#how-a-request-works}

모델 이름과 입력을 보냅니다. API는 파일이 아니라 작업 ID를 반환합니다. 작업이 끝날 때까지 조회한 다음 결과물을 다운로드하세요.

```states
# 보낼 것
POST: 모델과 입력
# Runway가 처리
작업 ID: 5초마다 조회
# 다운로드
output: 24~48시간 동안 유효한 링크
```

모든 HTTP 요청에는 세 가지가 들어갑니다. SDK는 이를 자동으로 추가합니다. 키에 관한 내용은 [인증](/guides/authentication)에 있습니다.

| | |
| --- | --- |
| 주소 | `https://api.dev.runwayml.com/v1` |
| `Authorization` | `Bearer`와 `RUNWAYML_API_SECRET`의 키 |
| `X-Runway-Version` | `2024-11-06` |

## 이미지를 동영상으로 만들기 {#turn-an-image-into-a-video}

`promptImage`에 이미지 링크를 넣고 `promptText`에 움직임을 설명하세요. 이 샘플은 Seedance 2.5를 사용합니다.

::sample image-link-to-video

## 링크 대신 파일 보내기 {#send-a-file-instead-of-a-link}

디스크에 있는 이미지는 데이터 URI로 파일 자체를 보내세요. 인코딩한 뒤 최대 5 MB까지 가능합니다. 더 크면 [먼저 업로드하세요](/assets/uploads).

::sample image-file-to-video

## 텍스트만으로 시작하기 {#start-from-text-alone}

이미지가 없다면 `POST /v1/text_to_video`를 사용하세요. `promptImage`는 빼세요. 이 필드는 `POST /v1/image_to_video`에서만 받으며, 거기에서는 필수입니다.

::sample home-text-to-video

## 참조로 이미지 만들기 {#make-an-image-from-references}

참조 이미지마다 `tag`를 붙이고 프롬프트에서 `@`로 불러오세요. 여기서는 한 이미지가 피사체이고 다른 이미지가 스타일을 정합니다.

::sample image-with-references

참조로 파일을 쓸 수도 있습니다. 태그가 없는 이미지도 결과의 스타일에 영향을 줍니다.

::sample image-with-file-reference

## 요청의 용도 표시하기 {#say-what-a-request-was-for}

`team:growth,env:prod` 같은 `X-Runway-Tags` 헤더를 추가하면 나중에 크레딧 사용량을 팀이나 환경별로 나눌 수 있습니다. [요청 태그](/usage/request-tags)를 참고하세요.
