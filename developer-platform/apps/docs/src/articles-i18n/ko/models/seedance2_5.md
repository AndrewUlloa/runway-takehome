---
outdated: true
title: Seedance 2.5
summary: 많은 참조 자료를 써서 최대 30초, 4K 동영상을 만듭니다.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedance2_5`
가격: 초당 $0.20부터
길이: 4~30초
제작사: ByteDance
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.
- [먼저 저렴한 초안으로 시험한](/guides/video#try-it-cheaply-first) 다음 1080p로 완성합니다.
- `mode`를 `edit` 또는 `extend`로 설정해 [동영상을 편집하거나 이어 가기](/guides/video#edit-a-video-you-have).

`edit`와 `extend`는 동영상의 비율을 유지하므로 `ratio`는 빼세요. `edit`에는 `duration`을 `auto`로 설정하세요. 입력 동영상은 480p 이상이어야 합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 15,000자. 생략할 수 있습니다. |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 30 |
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
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 20크레딧($0.20) |
| 720p | 초당 30크레딧($0.30) |
| 1080p | 초당 68크레딧($0.68) |
| 4K | 초당 110크레딧($1.10) |
| 입력 동영상 | 크기에 따라 그 동영상 1초마다 10, 15, 34 또는 57크레딧 추가 |
| 최소 요금 | 80크레딧($0.80) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--seedance2_5

### 이미지에서 {#from-an-image}

::sample image-to-video--seedance2_5

### 동영상에서 {#from-a-video}

::sample video-to-video--seedance2_5

## 4K 동영상 만들기 {#make-a-4k-video}

4K는 `ratio`로 선택하세요.

::sample seedance-4k

## 초안을 만든 다음 완성하기 {#draft-then-finish}

초안은 항상 480p입니다. 7일 안에 그 작업 ID만 보내면 1080p로 완성합니다. 요금은 둘 다 냅니다.

::sample seedance-draft

::sample seedance-finish-draft
