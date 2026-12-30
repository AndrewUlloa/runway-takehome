---
outdated: true
title: Seedream 5.5 Layers
summary: 이미지를 배경과 최대 99개의 레이어로 나눕니다.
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

## 하는 일 {#what-it-does}

- 이미지 한 장을 [레이어](/guides/image)로 나누기.

배경도 레이어 하나로 셉니다. Runway는 `maxImages`만큼, 바꾸지 않으면 30개의 크레딧을 잡아 두고 쓰지 않은 만큼 돌려줍니다.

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
| 1K 및 1.5K | 레이어당 2크레딧 |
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
