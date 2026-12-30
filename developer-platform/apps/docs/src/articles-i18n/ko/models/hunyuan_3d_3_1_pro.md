---
outdated: true
title: Hunyuan 3D 3.1 Pro
summary: 텍스트나 최대 8개 각도의 이미지로 3D 오브젝트를 만듭니다.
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

## 하는 일 {#what-it-does}

- [텍스트로 3D 만들기](/guides/3d).
- [이미지로 3D 만들기](/guides/3d).

빛에 반응하는 재질은 `enablePbr`로 켭니다. 정면 이미지를 넣으세요. 이미지는 각 변이 128~5,000픽셀이고 최대 8 MB입니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,024자 |
| 이미지 | 최대 8장. 1장 이상 필요합니다. |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 면 개수 | 40,000~1,500,000 |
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

## 두 각도의 이미지 보내기 {#send-two-views}

::sample mesh-from-two-views
