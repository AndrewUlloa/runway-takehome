---
title: Kling 3.0 Standard
summary: 텍스트와 이미지로 만드는 3~15초 720p 동영상입니다. 오디오와 멀티샷 프롬프트를 선택할 수 있습니다.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `kling3.0_standard`
가격: 초당 $0.09부터
길이: 3~15초
제작사: Kling
```

::playground

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자. 생략할 수 있습니다. |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280`, `960:960` |

## 가격 {#price}

| | |
| --- | --- |
| 소리 있음 | 초당 13크레딧($0.13) |
| 소리 없음 | 초당 9크레딧($0.09) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Kling. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--kling3.0_standard

### 이미지에서 {#from-an-image}

::sample image-to-video--kling3.0_standard
