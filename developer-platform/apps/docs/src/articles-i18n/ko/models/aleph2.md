---
outdated: true
title: Aleph 2.0
summary: 가지고 있는 동영상을 프롬프트로 바꿉니다.
type: model
makes: video
added: 2026-06-02
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /guides/professional-outputs: ProRes, 이미지 시퀀스, HDR
---

```facts
모델 ID: `aleph2`
가격: 초당 $0.28
길이: 원본 동영상과 같음
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트나 직접 편집한 최대 5개의 프레임으로 [동영상 바꾸기](/guides/video#edit-a-video-you-have).
- ProRes, PNG 시퀀스, HDR을 포함한 [편집용 파일](/guides/professional-outputs).

결과는 원본 동영상의 길이와 크기를 1080p까지 유지합니다. 동영상은 2~30초, 초당 30프레임 이하여야 합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,000자. 생략할 수 있습니다. |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | 원본 동영상의 크기, 최대 1080p |
| 비율 | `targetAspectRatio`로 변경 |

## 가격 {#price}

| | |
| --- | --- |
| MP4 | 초당 28크레딧($0.28) |
| 최소 요금 | 56크레딧($0.56) |
| ProRes 또는 PNG | 초당 5크레딧 추가 |
| 10비트 및 HDR | 초당 20크레딧 추가, 4메가픽셀을 넘으면 40크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample video-to-video--aleph2
