---
outdated: true
title: Tripo H3.5
summary: 텍스트나 최대 4개 각도의 이미지로 텍스처가 더 고운 3D 오브젝트를 만듭니다.
type: model
makes: 3d
added: 2026-12-21
updated: 2026-12-30
related:
  - /guides/3d: 요청을 보내고 오브젝트 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `tripo3d_h3_5`
가격: 개당 $0.30부터
제작사: Tripo
```

::playground

## 하는 일 {#what-it-does}

- [텍스트로 3D 만들기](/guides/3d).
- [이미지로 3D 만들기](/guides/3d).

`texture`와 `pbr`를 모두 `false`로 설정하지 않는 한 텍스처가 들어갑니다. 이미지가 여러 장이면 `type`에 각 각도를 적으세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,024자 |
| 이미지 | 최대 4장. 1장 이상 필요합니다. |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 면 개수 | 1,000~5,000,000 |
| 파일 | GLB |

## 가격 {#price}

| | |
| --- | --- |
| 텍스처 없음 | 개당 30크레딧($0.30) |
| 표준 텍스처 | 개당 40크레딧($0.40) |
| 세밀한 텍스처 | 개당 50크레딧($0.50) |
| 가장 세밀한 텍스처 | 개당 60크레딧($0.60) |
| 세밀한 형태 | 15크레딧 추가 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Tripo. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-mesh--tripo3d_h3_5

### 이미지에서 {#from-images}

::sample image-to-mesh--tripo3d_h3_5
