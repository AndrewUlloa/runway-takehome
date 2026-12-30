---
outdated: true
title: Ideogram Vector
summary: 텍스트나 이미지로 SVG 그림을 만듭니다.
type: model
makes: image
added: 2026-10-28
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `ideogram_vector`
가격: SVG당 $0.11부터
제작사: Ideogram
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [이미지](/guides/image) 만들기. 참조 이미지는 있어도 없어도 됩니다.
- 이미지를 SVG로 바꿉니다.

요청마다 SVG를 하나 만듭니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 9,500자 |
| 참조 이미지 | 최대 5 |
| 이미지 | 1개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 자동으로 정해집니다 | `auto` |

## 가격 {#price}

| | |
| --- | --- |
| 낮은 품질 | 14크레딧 |
| 중간 | 17크레딧 |
| 높음 | 22크레딧, 참조 이미지를 쓰면 35크레딧 |
| 이미지에서 | 11크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Ideogram. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 프롬프트 사용하기 {#with-a-prompt}

::sample text-to-image--ideogram_vector

### 이미지에서 {#from-an-image}

::sample image-to-vector
