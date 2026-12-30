---
outdated: true
title: HappyWan Prime
summary: 4K와 HDR도 만드는 더 빠른 HappyWan입니다.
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

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.
- `mode`를 `edit` 또는 `extend`로 설정해 동영상을 편집하거나 이어 갑니다.
- `dynamicRange`를 `hdr`로 설정해 4K HDR로 만듭니다.

`edit`와 `extend`에는 자동 `ratio`를 쓰세요. `edit`는 동영상 길이를 따르므로 `duration`은 빼세요.

`3840:2160`과 `4096:2160`은 텍스트와 참조 자료에는 쓸 수 있지만 첫 프레임이나 마지막 프레임과는 쓸 수 없습니다. `auto_4k`는 모두와 쓸 수 있습니다.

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

## 4K HDR 동영상 만들기 {#make-a-4k-hdr-video}

HDR은 4K에서만 됩니다.

::sample happywan-hdr

## 이미지 스타일 따르기 {#follow-the-style-of-an-image}

`position`을 빼면 이미지가 프레임을 고정하지 않고 스타일을 이끕니다.

::sample happywan-image

## 4K로 동영상 편집하기 {#edit-a-video-in-4k}

::sample happywan-edit
