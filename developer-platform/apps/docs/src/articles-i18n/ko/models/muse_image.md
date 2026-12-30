---
outdated: true
title: Muse Image
summary: 텍스트나 참조 이미지로 이미지를 저렴하게 만듭니다.
type: model
makes: image
added: 2026-08-26
updated: 2026-12-30
related:
  - /guides/image: 요청을 보내고 이미지 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `muse_image`
가격: 장당 $0.01
제작사: Meta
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
| 크기 | `2352:1008`, `2016:1152`, `1920:1280`, `1792:1344`, `1600:1600`, `1344:1792`, `1280:1920`, `1152:2016` |
| 자동으로 정해집니다 | `auto` |
| 요청당 이미지 수 | 1~10 |
| 파일 | WebP, PNG, JPEG |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 장당 1크레딧($0.01) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Meta. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-image--muse_image
