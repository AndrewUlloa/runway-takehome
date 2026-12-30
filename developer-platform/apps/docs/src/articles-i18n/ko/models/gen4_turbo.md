---
title: Gen-4 Turbo
summary: 이미지로 동영상을 만드는 Runway의 가장 빠른 모델입니다.
type: model
makes: video
added: 2025-04-04
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gen4_turbo`
가격: 초당 $0.05
길이: 2~10초
제작사: Runway
```

::playground

- [가이드](https://help.runwayml.com/hc/en-us/articles/37327109429011-Creating-with-Gen-4)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,000자. 생략할 수 있습니다. |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280`, `1104:832`, `832:1104`, `960:960`, `1584:672` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 초당 5크레딧($0.05) |
| 예시 | 5초 동영상에 25크레딧($0.25) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample image-to-video--gen4_turbo
