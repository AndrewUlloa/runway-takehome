---
title: 업스케일하고 HDR 추가하기
summary: 이미지나 동영상을 키우고, 프레임 속도를 바꾸거나, HDR로 변환하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/professional-outputs: 모든 HDR 및 ProRes 형식
  - /guides/pricing: 이미지, 프레임, 초별 요금
---

## 사용할 모델 {#which-model-to-use}

| 원하는 결과 | 모델 | 한도 |
| --- | --- | --- |
| 최대 16배 큰 이미지 | [Magnific Precision Upscaler](/models/magnific_precision_upscaler_v2) |
| 2K, 4K 또는 8K 이미지 | [Nano Banana 3 Upscale](/models/nano_banana_3_upscale) | 이미지가 요청하는 크기보다 작아야 합니다 |
| 최대 4K 동영상 | [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) | 30초 |
| 새 프레임 속도 | [Enhance Frame Rate](/models/enhance_frame_rate) | 300초 |
| HDR 동영상 | [Ruby](/models/ruby) | 30초, 최대 4K |

## 이미지 업스케일하기 {#upscale-an-image}

::sample image-upscale

Nano Banana 3 Upscale은 대신 목표 크기를 받으며, 이미지의 비율을 유지합니다.

::sample nano-banana-upscale

## 동영상 업스케일하기 {#upscale-a-video}

`resolution`을 `720p`, `1k`, `2k`, `4k` 중 하나로 설정하세요. 요금은 프레임 수를 따르므로 초당 60프레임 클립은 30프레임 클립의 두 배입니다.

::sample video-upscale

## 프레임 속도 바꾸기 {#change-the-frame-rate}

같은 엔드포인트에서 `enhance_frame_rate`를 고르면 프레임 속도를 바꿉니다. `targetFramerate`를 `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97`, `59_94` 중 하나로 설정하세요.

::sample video-upscale--enhance_frame_rate

## 동영상을 HDR로 바꾸기 {#turn-a-video-into-hdr}

Ruby는 표준 동영상을 받아 진짜 HDR로 반환합니다. 이미 HDR인 동영상은 거부합니다.

::sample video-to-hdr
