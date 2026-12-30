---
outdated: true
title: Ruby
summary: 일반 동영상을 HDR로 바꿉니다.
type: model
makes: upscale
added: 2026-08-20
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 파일을 보내고 더 나은 파일 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `ruby`
가격: 초당 $0.20부터
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- [동영상을 HDR로 변환하기](/guides/upscale-hdr).
- HEVC, ProRes 또는 EXR 파일. [HDR](/guides/upscale-hdr)을 참고하세요.

이미 HDR인 동영상은 쓸 수 없습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 동영상 | 1개 |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | 원본 동영상의 크기 |

## 가격 {#price}

| | |
| --- | --- |
| 최대 4메가픽셀 | 초당 20크레딧($0.20) |
| 더 큰 크기 | 초당 40크레딧($0.40) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample video-to-hdr
