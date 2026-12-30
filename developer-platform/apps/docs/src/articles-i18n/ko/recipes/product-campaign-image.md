---
outdated: true
title: Product Campaign Image
summary: 제품 사진 한 장과 짧은 브리프로 캠페인 이미지 네 장을 만드세요.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 사진 준비하기
  - /recipes/product-ad: 제품 동영상 만들기
  - /recipes/marketing-stock-image: 제품 없이 이미지 만들기
---

```facts
비용: $1.44
결과물: 이미지 네 장
보낼 것: 사진 한 장과 브리프
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

설명한 스타일의 1080p 이미지 네 장입니다. 모든 이미지에서 제품은 그대로이므로 가장 좋은 것을 고르면 됩니다.

## 입력 선택하기 {#choose-your-inputs}

```fields
image | object | required | 모든 이미지에 담을 제품 사진.
prompt | string | required | 모습, 스타일링, 분위기. 최대 3,500자.
version | string | required | `2026-06` 또는 `unsafe-latest`.
```

## 실행하기 {#run-it}

::sample product-campaign-image

## 더 나은 결과 얻기 {#get-a-better-result}

- 배경이 단순한 선명한 사진을 쓰세요.
- 스타일, 옷이나 소품, 분위기를 구체적으로 적으세요. "멋지고 현대적으로"만으로는 레시피가 참고할 것이 거의 없습니다.

## 비용 {#what-it-costs}

이미지 한 장은 36크레딧이고, 호출마다 항상 네 장을 만듭니다. 합계 144크레딧($1.44)입니다.
