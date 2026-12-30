---
outdated: true
title: Trellis 2
summary: 이미지 한 장으로 텍스처가 있는 3D 오브젝트를 만듭니다.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: 요청을 보내고 오브젝트 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `trellis_2`
가격: 개당 $0.25부터
제작사: Microsoft
```

::playground

## 하는 일 {#what-it-does}

- [이미지로 3D 만들기](/guides/3d).

세밀함은 `resolution`으로 정하며, 바꾸지 않으면 1024입니다. 이미지는 각 변이 최대 4,096픽셀입니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 이미지 | 1개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 해상도 | `512`, `1024`, `1536` |
| 텍스처 크기 | `1024`, `2048`, `4096` |
| 면 개수 | 5,000~2,000,000 |
| 파일 | GLB |

## 가격 {#price}

| | |
| --- | --- |
| 세밀함 512 | 개당 25크레딧($0.25) |
| 세밀함 1024 | 개당 30크레딧($0.30) |
| 세밀함 1536 | 개당 35크레딧($0.35) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Microsoft. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample image-to-mesh--trellis_2

## 세밀함 선택하기 {#choose-the-detail}

::sample trellis-mesh
