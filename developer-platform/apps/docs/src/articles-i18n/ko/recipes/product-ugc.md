---
outdated: true
title: Product UGC
summary: 사람이 제품을 보여 주는 세로 동영상을 소셜 게시물 스타일로 만드세요.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 사람 사진 준비하기
  - /policies/usage-rules: 다른 사람의 얼굴을 쓰는 규칙
  - /recipes/product-ad: 출연자 없는 동영상
---

```facts
비용: $1.92부터
결과물: 세로 동영상 한 개
보낼 것: 사진 두 장
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

사진 속 사람이 제품에 대해 이야기하는, 손에 들고 찍은 듯한 영상입니다. UGC는 사용자가 만든 콘텐츠를 뜻합니다.

> [!WARNING] 먼저 허락을 받으세요
> 광고에 나오는 데 동의한 사람의 사진만 쓰세요.

## 입력 선택하기 {#choose-your-inputs}

```fields
characterImage | object | required | 사람 사진. 너비를 높이로 나눈 값이 0.4~4여야 합니다.
productImage | object | required | 제품 사진. 같은 조건을 따릅니다.
version | string | required | `2026-06` 또는 `unsafe-latest`.
productInfo | string | optional | 제품이 하는 일과 언급할 내용. 최대 2,500자.
userConcept | string | optional | 말투 또는 대본 전체. 최대 3,500자.
duration | integer | optional | 4~15초. 비워 두면 15초입니다.
ratio | string | optional | `720:1280` 또는 `1080:1920`.
audio | boolean | optional | 소리를 추가합니다. 비워 두면 켜집니다.
```

## 실행하기 {#run-it}

::sample product-ugc

## 더 나은 결과 얻기 {#get-a-better-result}

- 얼굴 전체가 보이는 밝은 사진을 쓰세요.
- 말이 중요하다면 `userConcept`에 대본 전체를 쓰세요.

## 비용 {#what-it-costs}

| 크기 | 처음 4초 | 이후 1초당 | 15초 |
| --- | --- | --- | --- |
| 720p | 192크레딧 | 36크레딧 | 588크레딧($5.88) |
| 1080p | 208크레딧 | 40크레딧 | 648크레딧($6.48) |
