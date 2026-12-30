---
title: Nano Banana 2 Lite
summary: 1K 해상도의 이미지 생성과 참조 이미지 기반 편집입니다.
type: model
makes: image
added: 2026-10-21
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gemini_image3.1_flash_lite`
가격: 장당 $0.04
제작사: Google
```

::playground

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 45,000자 |
| 참조 이미지 | 최대 14 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1024:1024`, `848:1264`, `1264:848`, `896:1200`, `1200:896`, `928:1152`, `1152:928`, `768:1376`, `1376:768`, `1584:672` |
| 요청당 이미지 수 | 1 또는 4 |

## 가격 {#price}

| | |
| --- | --- |
| 1K | 장당 4크레딧($0.04) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--gemini_image3.1_flash_lite
