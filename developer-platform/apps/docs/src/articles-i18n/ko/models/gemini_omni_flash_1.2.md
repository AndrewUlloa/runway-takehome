---
title: Gemini Omni 1.2 Flash
summary: 텍스트, 키프레임, 참조 자료로 360p부터 4K까지 동영상을 생성하고, 동영상 편집과 연장도 할 수 있습니다.
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gemini_omni_flash_1.2`
가격: 초당 $0.02부터
길이: 3~15초
제작사: Google
```

::playground

- [동영상에서 동영상으로](/api/video-to-video)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 5 |
| 참조 동영상 | 최대 3 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `640:360`, `360:640`, `1280:720`, `720:1280`, `1920:1080`, `1080:1920`, `3840:2160`, `2160:3840` |

## 가격 {#price}

| | |
| --- | --- |
| 360p | 초당 2크레딧($0.02) |
| 720p | 초당 7크레딧($0.07) |
| 1080p | 초당 10크레딧($0.10) |
| 4K | 초당 21크레딧($0.21) |
| 이미지당 | 1크레딧 |
| 입력 동영상 | 그 동영상 1초마다 1크레딧 |
| 최소 요금 | 6크레딧($0.06) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--gemini_omni_flash_1.2

### 이미지에서 {#from-an-image}

::sample image-to-video--gemini_omni_flash_1.2

### 동영상에서 {#from-a-video}

::sample video-to-video--gemini_omni_flash_1.2
