---
title: Seedream 5.5 Layers
summary: 원본 이미지를 기본 이미지와 편집 가능한 투명 레이어로 나눕니다.
type: model
makes: image
added: 2026-11-12
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedream5.5_layers`
가격: 장당 $0.02부터
제작사: ByteDance
```

::playground

## Seedream 5.5 Layers {#seedream-5-5-layers}

Seedream 5.5 Layers(`seedream5.5_layers`)는 [Seedream 5 Pro Layers](/models/seedream5_pro_layers)와 같은 방식으로 원본 이미지 한 장을 기본 이미지와 편집 가능한 투명 레이어로 나눕니다. 이미지 한 장을 `POST /v1/text_to_image`로 보내세요. `promptText`는 선택 사항이며 분리할 요소를 설명할 수 있습니다.

`resolution`은 `auto`(기본값), `1k`, `1.5k`, `2k`를 받습니다. `outputFormat`은 기본 이미지 형식을 `png`(기본값) 또는 `jpeg`로 정하며, 분리된 레이어는 항상 투명 PNG입니다. `maxImages`는 기본 이미지를 포함해 작업이 반환할 수 있는 최대 이미지 수를 2~100(기본값 30)으로 정합니다. `optimizePromptMode`는 지원하지 않습니다.

::sample seedream-layers

완료된 작업에는 Seedream 5 Pro Layers와 같은 `output`과 `layers` 필드가 있습니다. 반환된 이미지마다 청구되므로 `maxImages`를 낮추면 작업을 시작하는 데 필요한 크레딧이 줄어듭니다. [이미지 입력 요구 사항](/assets/inputs#seedream-layers-inputs)과 [요금](/guides/pricing#seedream-5-5-layers)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자. 생략할 수 있습니다. |
| 이미지 | 1장, 필수 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `auto`, `1k`, `1.5k`, `2k` |
| 파일 | PNG, JPEG |

## 가격 {#price}

| | |
| --- | --- |
| 1K 및 1.5K | 레이어당 2 크레딧 |
| 2K 및 자동 | 레이어당 4크레딧 |
| 보내는 이미지 | 0.8크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--seedream5.5_layers
