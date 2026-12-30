---
outdated: true
title: Ideogram 4.0
summary: 글자가 또렷한 이미지를 2K로 만듭니다.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `ideogram_4_0`
가격: 장당 $0.04부터
제작사: Ideogram
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [이미지](/guides/image) 만들기. 참조 이미지는 있어도 없어도 됩니다.

품질은 바꾸지 않으면 `medium`입니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자 |
| 참조 이미지 | 1개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072` |
| 요청당 이미지 수 | 1~4 |

## 가격 {#price}

| | |
| --- | --- |
| 낮은 품질 | 장당 4크레딧($0.04) |
| 중간 | 장당 7크레딧($0.07) |
| 높음 | 장당 11크레딧($0.11) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Ideogram. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--ideogram_4_0
