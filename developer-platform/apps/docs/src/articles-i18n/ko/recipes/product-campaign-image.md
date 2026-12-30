---
title: Product Campaign Image
summary: Product Campaign Image 레시피는 제품 이미지와 스타일 브리프로 패션 캠페인 이미지 네 장을 생성합니다. 게재 위치에 바로 쓸 수 있는 메인 비주얼입니다.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: 동영상 버전
  - /recipes/marketing-stock-image: 브랜드 스톡 이미지
---

```facts
비용: $1.44
결과물: 이미지 네 장
보낼 것: 사진 한 장과 브리프
버전: `2026-06`
```

::playground

**Product Campaign Image** 레시피는 제품 이미지 한 장과 스타일 브리프로 패션 캠페인 이미지 네 장을 생성합니다. 모든 이미지에서 제품을 그대로 유지하면서 완성도 높은 메인 비주얼 스타일의 이미지를 만들며, 랜딩 페이지, 광고, 소셜 게재 위치에 두루 사용할 수 있습니다.

## 작동 방식 {#how-it-works}

캠페인 전체에서 유지할 제품 이미지와 크리에이티브 방향을 설명하는 `prompt`를 제공하세요. 레시피는 브랜드에 맞는 캠페인 이미지 네 장을 생성하고, 출력을 기다릴 수 있는 작업을 반환합니다.

## 입력 {#inputs}

| 입력 | 필수 | 설명 |
| - | - | - |
| `version` | 예 | 워크플로 버전. 동작을 고정하려면 `2026-06`처럼 날짜가 지정된 버전을, 최신 안정 버전을 따라가려면 `unsafe-latest`를 사용하세요. |
| `image` | 예 | 생성된 캠페인 전체에서 유지할 제품 이미지(`{ uri }` 형식). |
| `prompt` | 예 | 캠페인의 스타일 / 크리에이티브 브리프. 예: "High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K"(최대 3500자). |

`uri`는 HTTPS URL, Runway 업로드 URI 또는 [데이터 URI](/assets/inputs#images)를 받습니다.

## 예시 {#example}

::sample product-campaign-image

SDK 예제는 완성된 출력을 기다립니다. cURL에서는 `GET /v1/tasks/{id}`를 폴링하여 상태와 출력 이미지 URL들을 확인하세요. [API 사용하기](/guides/using-the-api)를 참고하세요.

## 최상의 결과를 위한 팁 {#tips-for-best-results}

* 제품이 배경과 깔끔하게 분리된 고해상도 제품 사진을 사용하세요.
* 브리프를 구체적으로 작성하세요. 캠페인으로 전달하려는 미학, 스타일링, 분위기를 명시하세요.
* 한 세트를 생성하고 골라 보세요. 레시피는 선택할 수 있는 변형 네 개를 반환합니다.
* 자세한 내용은 [참조 미디어 지침](/recipes/reference-media)을 참고하세요.

## 레퍼런스 {#reference}

- [Product Campaign Image API 레퍼런스](/api/product-campaign-image): 대화형 탐색기에서 전체 요청 및 응답 스키마를 확인하세요.
