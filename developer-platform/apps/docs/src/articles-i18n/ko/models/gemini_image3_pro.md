---
title: Nano Banana Pro
summary: 4K 해상도를 지원하는 이미지 생성입니다.
type: model
makes: image
added: 2026-04-30
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gemini_image3_pro`
가격: 장당 $0.20부터
제작사: Google
```

::playground

- [가이드](https://help.runwayml.com/hc/en-us/articles/50317213804435-Creating-images-with-Nano-Banana)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 45,000자 |
| 참조 이미지 | 최대 14 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 1K | `1344:768`, `768:1344`, `1024:1024`, `1184:864`, `864:1184`, `1536:672`, `832:1248`, `1248:832`, `896:1152`, `1152:896` |
| 2K | `2048:2048`, `1696:2528`, `2528:1696`, `1792:2400`, `2400:1792`, `1856:2304`, `2304:1856`, `1536:2752`, `2752:1536`, `3168:1344` |
| 4K | `4096:4096`, `3392:5056`, `5056:3392`, `3584:4800`, `4800:3584`, `3712:4608`, `4608:3712`, `3072:5504`, `5504:3072`, `6336:2688` |
| 요청당 이미지 수 | 1 또는 4 |

## 가격 {#price}

| | |
| --- | --- |
| 1K 및 2K | 이미지당 20 크레딧($0.20) |
| 4K | 장당 40크레딧($0.40) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--gemini_image3_pro
