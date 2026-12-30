---
title: Nano Banana 3 Layers
summary: 원본 이미지 한 장을 편집 가능한 투명 PNG 레이어로 나눕니다.
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `nano_banana_3_layers`
가격: 장당 $0.24
제작사: Google
```

::playground

## Nano Banana 3 Layers {#nano-banana-3-layers}

Nano Banana 3 Layers(`nano_banana_3_layers`)는 원본 이미지 한 장을 편집 가능한 투명 PNG 레이어로 나눕니다. 이미지 한 장을 `POST /v1/text_to_image`로 보내세요. `promptText`는 선택 사항이며 분리할 요소를 설명할 수 있습니다. 생략하면 모델이 레이어를 고릅니다.

::sample nano-banana-layers

작업이 성공하면 `output`에는 레이어마다 URL이 하나씩 들어 있고, `layers`에는 각 레이어의 설명과 원본 이미지에서의 `boundingBox`가 절대 좌표와 정규화 좌표로 들어 있습니다. 각 레이어의 `uri`는 같은 인덱스의 출력 URL과 일치합니다. [요금](/guides/pricing#image-generation-pricing)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 45,000자. 생략할 수 있습니다. |
| 이미지 | 1장, 필수 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 가격 {#price}

| | |
| --- | --- |
| 모든 이미지 | 레이어 수와 관계없이 24크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--nano_banana_3_layers
