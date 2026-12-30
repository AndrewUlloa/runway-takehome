---
outdated: true
title: Enhance Frame Rate
summary: 동영상의 초당 프레임 수를 바꿉니다.
type: model
makes: upscale
added: 2026-09-17
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 파일을 보내고 더 나은 파일 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `enhance_frame_rate`
가격: 2초마다 $0.01
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- [동영상 변환하기](/guides/upscale-hdr).

동영상은 5분까지입니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 동영상 | 1개 |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 초당 프레임 수 | `23_98`, `24`, `25`, `29_97`, `30`, `48`, `50`, `59_94`, `60`, `120` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 샘플 레이트 | 2초마다 1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample video-upscale--enhance_frame_rate
