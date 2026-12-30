---
outdated: true
title: Gen-4 Image Turbo
summary: Runway에서 가장 빠른 이미지 모델입니다. 참조 이미지가 필요합니다.
type: model
makes: image
added: 2025-08-19
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gen4_image_turbo`
가격: 장당 $0.02
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- 보낸 참조 이미지를 따르는 [이미지](/guides/image) 만들기.

이미지에 `tag`를 붙인 다음 프롬프트에 `@tag`라고 쓰세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,000자 |
| 참조 이미지 | 최대 3장. 1장 이상 필요합니다. |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 2크레딧($0.02) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--gen4_image_turbo
