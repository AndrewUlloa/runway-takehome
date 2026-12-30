---
outdated: true
title: Krea Image 3
summary: 참조 이미지를 최대 7장 써서 스타일을 살린 2K 이미지를 만듭니다.
type: model
makes: image
added: 2026-12-17
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `krea_image_3`
가격: 장당 $0.06
제작사: Krea
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [이미지](/guides/image) 만들기. 참조 이미지는 있어도 없어도 됩니다.

어려운 프롬프트에는 `thinkingMode`를 `high`로 설정하세요. 가격은 같습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 5,000자 |
| 참조 이미지 | 최대 7 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `2048:2048`, `1824:2288`, `1776:2368`, `1680:2512`, `1536:2736`, `2288:1824`, `2368:1776`, `2512:1680`, `2736:1536`, `3136:1344` |
| 자동으로 정해집니다 | `auto` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 6크레딧($0.06) |
| 참조 자료 | 추가 요금 없음 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Krea. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--krea_image_3
