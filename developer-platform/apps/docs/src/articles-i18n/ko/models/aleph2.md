---
title: Aleph 2.0
summary: 키프레임으로 제어하는 Runway의 대표 인컨텍스트 동영상 편집 모델입니다.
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

- [출력 형식](/guides/professional-outputs#editorial-containers)
- [가이드](https://help.runwayml.com/hc/en-us/articles/51683104370451-Creating-with-Edit-Studio)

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
