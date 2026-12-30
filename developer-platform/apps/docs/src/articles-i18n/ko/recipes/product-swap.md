---
outdated: true
title: Product Swap
summary: 카메라 움직임, 빛, 장면은 그대로 두고 동영상 속 제품을 바꾸세요.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 바꾸기 좋은 동영상 고르기
  - /recipes/product-ad: 동영상 대신 사진으로 시작하기
  - /assets/inputs: 파일 형식과 크기
---

```facts
비용: $2.12부터
결과물: 동영상 한 개
보낼 것: 동영상과 사진
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

내 제품이 들어간 같은 동영상입니다. 좋은 광고 하나로 카탈로그 전체를 다룰 수 있습니다.

## 입력 선택하기 {#choose-your-inputs}

```fields
referenceVideo | object | required | 바꿀 동영상. 길이는 1.8~15초.
originalProductImage | object | required | 지금 동영상에 나오는 제품의 사진.
newProductImages | array | required | 새 제품 사진 1~10장. 각각의 `view`를 `front`, `side`, `back`으로 표시하세요. 모든 각도가 한 장에 있는 이미지라면 `view`를 비워 두세요.
version | string | required | `2026-06` 또는 `unsafe-latest`.
duration | integer | optional | 4~15초. 비워 두면 10초입니다.
resolution | string | optional | `720p` 또는 `1080p`. 비워 두면 `720p`입니다.
audio | boolean | optional | 소리를 추가합니다. 비워 두면 켜집니다.
```

## 실행하기 {#run-it}

::sample product-swap

## 더 나은 결과 얻기 {#get-a-better-result}

- 비슷한 것끼리 바꾸세요. 물병은 다른 물병으로 바꿀 수 있지만, 누군가 마시고 있는 병을 머리빗으로 바꿀 수는 없습니다.
- 동영상에 나오는 면은 새 제품 사진도 모두 보내세요.
- 제품이 계속 잘 보이는 동영상을 고르세요.

## 비용 {#what-it-costs}

| 크기 | 처음 4초 | 이후 1초당 | 10초 |
| --- | --- | --- | --- |
| 720p | 212크레딧 | 36크레딧 | 428크레딧($4.28) |
| 1080p | 228크레딧 | 40크레딧 | 468크레딧($4.68) |
