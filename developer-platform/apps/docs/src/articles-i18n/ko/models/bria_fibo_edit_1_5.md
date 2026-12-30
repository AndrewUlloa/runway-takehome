---
outdated: true
title: FIBO Edit 1.5
summary: 이미지를 최대 4장 편집합니다. 사용 허가를 받은 작품으로만 학습했습니다.
type: model
makes: image
added: 2026-10-08
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `bria_fibo_edit_1_5`
가격: 장당 $0.05
제작사: Bria
```

::playground

## 하는 일 {#what-it-does}

- 지시에 따라 [이미지 편집하기](/guides/image).

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 10,000자 |
| 참조 이미지 | 최대 4 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| 자동으로 정해집니다 | `auto` |
| 파일 | PNG, JPEG |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 5크레딧($0.05) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Bria. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--bria_fibo_edit_1_5
