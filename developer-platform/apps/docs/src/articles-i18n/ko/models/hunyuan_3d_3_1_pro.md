---
title: Hunyuan 3D 3.1 Pro
summary: 텍스트나 최대 8개 시점의 이미지로 GLB 메시를 생성합니다. 텍스처 포함 또는 형상만 출력할 수 있고 PBR 재질을 추가할 수 있습니다.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: 요청을 보내고 오브젝트 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `hunyuan_3d_3_1_pro`
가격: 개당 $0.38부터
제작사: Tencent
```

::playground

- [3D 메시 생성](/guides/models#3d-mesh-generation)

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,024자 |
| 이미지 | 최대 8장. 1장 이상 필요합니다. |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 면 수 | 40,000~1,500,000 |
| 파일 | GLB |

## 가격 {#price}

| | |
| --- | --- |
| 모든 오브젝트 | 개당 38크레딧($0.38) |
| 빛에 반응하는 재질 | 15크레딧 추가 |
| 이미지 여러 장 | 15크레딧 추가 |
| 면 개수 직접 지정 | 15크레딧 추가 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Tencent. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-mesh--hunyuan_3d_3_1_pro

### 이미지에서 {#from-images}

::sample image-to-mesh--hunyuan_3d_3_1_pro
