---
title: Nano Banana 3 Upscale
summary: 이미지 한 장을 업스케일합니다.
type: model
makes: upscale
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 파일을 보내고 더 나은 파일 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `nano_banana_3_upscale`
가격: 장당 $0.06부터
제작사: Google
```

::playground

## Nano Banana 3 Upscale {#nano-banana-3-upscale}

Nano Banana 3 Upscale(`nano_banana_3_upscale`)은 `POST /v1/image_upscale`에서 이미지 한 장을 업스케일합니다. `resolution`으로 출력 크기를 `2k`(기본값), `4k`, `8k` 중에서 정합니다. 출력은 입력의 화면비를 유지합니다.

입력은 선택한 크기보다 작아야 합니다. 이미지의 너비×높이가 2048×2048, 4096×4096, 8192×8192픽셀에 이르면 각각 2K, 4K, 8K로 간주하며, 이미지가 이미 충족하는 크기를 요청하면 400이 반환됩니다.

::sample nano-banana-upscale

[요금](/guides/pricing#image-upscale-pricing)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 이미지 | 1개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `2k`, `4k`, `8k` |

## 가격 {#price}

| | |
| --- | --- |
| 2K | 장당 6크레딧($0.06) |
| 4K | 장당 12크레딧($0.12) |
| 8K | 장당 35크레딧($0.35) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample image-upscale--nano_banana_3_upscale
