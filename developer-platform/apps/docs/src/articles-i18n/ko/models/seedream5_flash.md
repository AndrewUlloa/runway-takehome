---
outdated: true
title: Seedream 5.0 Flash
summary: 1K와 2K 이미지를 저렴하게 만듭니다.
type: model
makes: image
added: 2026-10-15
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seedream5_flash`
가격: 장당 $0.02
제작사: ByteDance
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [이미지](/guides/image) 만들기. 참조 이미지는 있어도 없어도 됩니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자 |
| 참조 이미지 | 최대 10 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1184:896`, `896:1184`, `1376:768`, `768:1376`, `1248:832`, `832:1248`, `1568:672` |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| 자동으로 정해집니다 | `auto_1k`, `auto_2k` |
| 요청당 이미지 수 | 1~4 |
| 파일 | PNG, JPEG |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 2크레딧($0.02) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--seedream5_flash
