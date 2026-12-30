---
outdated: true
title: Nano Banana 3 Layers
summary: 이미지를 편집할 수 있는 투명 레이어로 나눕니다.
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

## 하는 일 {#what-it-does}

- 이미지 한 장을 [레이어](/guides/image)로 나누기.

프롬프트가 없으면 모델이 레이어를 정합니다. 완료된 작업의 `layers`에서 각 레이어의 위치를 알 수 있습니다.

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
