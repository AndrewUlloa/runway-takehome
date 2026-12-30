---
title: HappyWan Prime
summary: 더 빠르게 생성하는 가속 버전의 HappyWan입니다. 네이티브 오디오, 2~45초 길이, 키프레임, 이미지·동영상·오디오 참조, 동영상 편집과 연장을 지원합니다. 출력은 480p, 720p, 1080p 또는 네이티브 4K(SDR 또는 HDR)입니다.
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `happywan_prime`
가격: 초당 $0.068부터
길이: 2~45초
제작사: Alibaba
```

::playground

## HappyWan Prime 4K 출력 {#happywan-prime-4k-output}

`happywan_prime`에서는 4K를 `resolution`이 아니라 `ratio`로 선택합니다. HDR은 `dynamicRange`를 `"hdr"`로 설정하고, SDR(`"sdr"`)은 생략하세요. HDR에는 4K가 필요합니다. `ratio`를 생략하면 여전히 `auto_1080p`가 선택됩니다. 표준 `happywan`은 4K와 `dynamicRange`를 지원하지 않습니다.

| 프레이밍 | 4K `ratio` | 지원되는 입력 |
| - | - | - |
| 자동 | `auto_4k` | 모든 모드 |
| 16:9(UHD) | `3840:2160` | 텍스트 및 참조 |
| 17:9(DCI) | `4096:2160` | 텍스트 및 참조 |
| 4:3 | `3336:2502` | 텍스트, 참조, 키프레임 |
| 1:1 | `2880:2880` | 텍스트, 참조, 키프레임 |
| 3:4 | `2502:3336` | 텍스트, 참조, 키프레임 |
| 9:16 | `2160:3840` | 텍스트, 참조, 키프레임 |
| 21:9 | `4410:1890` | 텍스트, 참조, 키프레임 |

예를 들어 [텍스트에서 동영상으로](/api/text-to-video)에서 UHD HDR 5초를 요청하려면 다음과 같이 합니다.

::sample happywan-hdr

[이미지에서 동영상으로](/api/image-to-video)에서는 단일 `promptImage` URI 또는 `position`을 `first`나 `last`로 설정한 배열로 키프레임을 제공합니다. 프레임을 고정하지 않고 스타일을 유도하려면 `position` **없이** 이미지 배열을 사용하세요. 예를 들어 다음 요청은 참조 이미지로 DCI 4K SDR을 만듭니다.

::sample happywan-image

[동영상에서 동영상으로](/api/video-to-video)에서 `reference` 모드는 위의 모든 비율을 지원합니다. 편집과 연장은 원본 구도를 유지하므로 `auto_4k`를 사용하세요. 연장에는 새 영상의 `duration`을 지정합니다. 편집은 원본 길이를 따르므로 `duration`을 완전히 생략하세요.

::sample happywan-edit

[입력 요구 사항](/assets/inputs), [출력 형식](/assets/outputs#happywan-prime-4k-video), [요금](/guides/pricing#video-generation-pricing)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 25,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 50 |
| 참조 동영상 | 최대 10개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 10개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| 자동으로 정해집니다 | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 6.8크레딧($0.068) |
| 720p | 초당 14크레딧($0.14) |
| 1080p | 초당 28크레딧($0.28) |
| 4K | 초당 51크레딧($0.51) |
| 4K HDR | 초당 59크레딧($0.59) |
| 입력 동영상 | 크기에 따라 그 동영상 1초마다 4.08, 8.4, 16.8 또는 31크레딧 추가 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Alibaba. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--happywan_prime

### 이미지에서 {#from-an-image}

::sample image-to-video--happywan_prime

### 동영상에서 {#from-a-video}

::sample video-to-video--happywan_prime
