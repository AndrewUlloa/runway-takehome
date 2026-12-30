---
outdated: true
title: Seedream 5.0 Lite
summary: 텍스트나 최대 14장의 참조 이미지로 이미지를 만듭니다.
type: model
makes: image
added: 2026-07-10
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedream5_lite`
가격: 장당 $0.04
제작사: ByteDance
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [이미지](/guides/image) 만들기. 참조 이미지는 있어도 없어도 됩니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자 |
| 참조 이미지 | 최대 14 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| 4K | `3072:3072`, `3456:2592`, `2592:3456`, `4096:2304`, `2304:4096`, `3744:2496`, `2496:3744`, `4704:2016` |
| 요청당 이미지 수 | 1~4 |
| 파일 | PNG, JPEG |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 4크레딧($0.04) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--seedream5_lite
