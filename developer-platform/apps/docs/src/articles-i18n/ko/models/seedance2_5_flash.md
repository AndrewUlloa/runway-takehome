---
title: Seedance 2.5 Flash
summary: 더 빠르고 저렴한 Seedance 2.5입니다. 480p와 720p에서 최대 30초 동영상을 만들며 이미지, 동영상, 오디오를 참조할 수 있습니다.
type: model
makes: video
added: 2026-11-16
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedance2_5_flash`
가격: 초당 $0.13부터
길이: 4~30초
제작사: ByteDance
```

::playground

- [가이드](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 15,000자. 생략할 수 있습니다. |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 10 |
| 참조 동영상 | 최대 5개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 5개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 13크레딧($0.13) |
| 720p | 초당 20크레딧($0.20) |
| 입력 동영상 | 크기에 따라 그 동영상 1초마다 7 또는 10크레딧 추가 |
| 최소 요금 | 52크레딧($0.52) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--seedance2_5_flash

### 이미지에서 {#from-an-image}

::sample image-to-video--seedance2_5_flash

### 동영상에서 {#from-a-video}

::sample video-to-video--seedance2_5_flash
