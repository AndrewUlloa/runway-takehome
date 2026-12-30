---
title: Seedance 2.0
summary: 길이, 비율, 오디오를 세밀하게 제어하는 영화 같은 동영상 생성입니다.
type: model
makes: video
added: 2026-05-28
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedance2`
가격: 초당 $0.14부터
길이: 4~15초
제작사: ByteDance
```

::playground

- [가이드](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 10,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 9 |
| 참조 동영상 | 최대 3개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 3개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840`, `2160:3840` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 14크레딧($0.14) |
| 720p | 초당 30크레딧($0.30) |
| 1080p | 초당 40크레딧($0.40) |
| 4K | 초당 150크레딧($1.50) |
| 최소 요금 | 56크레딧($0.56) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--seedance2

### 이미지에서 {#from-an-image}

::sample image-to-video--seedance2

### 동영상에서 {#from-a-video}

::sample video-to-video--seedance2
