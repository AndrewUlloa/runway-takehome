---
outdated: true
title: Product Ad
summary: 제품 사진으로 4~15초 동영상 광고를 만드세요.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 사진 준비하기
  - /recipes/product-campaign-image: 같은 제품의 정지 이미지
  - /recipes/product-ugc: 사람이 제품을 소개하는 동영상
---

```facts
비용: $2.00부터
결과물: 동영상 한 개
보낼 것: 사진 1~10장
버전: `2026-07`
```

::playground

## 받게 되는 결과 {#what-you-get}

제품이 주인공인 짧은 동영상입니다. 레시피가 사진을 살펴보고, 장면을 짜고, 촬영합니다.

::result 임시 이미지이며 이 레시피로 만든 것이 아닙니다

## 입력 선택하기 {#choose-your-inputs}

```fields
productImages | array | required | 제품 사진 1~10장. 첫 번째 사진이 가장 중요합니다.
version | string | required | `2026-07`, `2026-06` 또는 `unsafe-latest`.
styleImages | array | optional | 원하는 빛, 색, 분위기를 보여 주는 이미지 최대 네 장.
productInfo | string | optional | 제품에 대한 설명. 최대 2,500자.
userConcept | string | optional | 장면, 카메라, 이야기. 최대 3,500자.
ratio | string | optional | 720p: `1280:720`, `720:1280`, `960:960`, `834:1112`. 1080p: `1920:1080`, `1080:1920`, `1440:1440`, `1248:1664`.
duration | integer | optional | 4~15초. 비워 두면 10초입니다.
audio | boolean | optional | 소리를 추가합니다. 비워 두면 꺼집니다.
```

## 실행하기 {#run-it}

::sample product-ad

## 더 나은 결과 얻기 {#get-a-better-result}

- 제품이 모든 각도에서 제대로 보이도록 앞, 뒤, 옆 사진을 보내세요.
- 제품은 사진으로 보여 주고, 주변 장면은 `userConcept`로 설명하세요.

## 비용 {#what-it-costs}

| 크기 | 처음 4초 | 이후 1초당 | 10초 |
| --- | --- | --- | --- |
| 720p | 200크레딧 | 36크레딧 | 416크레딧($4.16) |
| 1080p | 216크레딧 | 40크레딧 | 456크레딧($4.56) |
