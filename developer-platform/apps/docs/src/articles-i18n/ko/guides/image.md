---
title: 이미지 만들기
summary: 프롬프트와 크기를 text_to_image에 보내세요. 참조 이미지를 추가하면 편집하거나 조합할 수 있습니다.
type: guide
updated: 2026-12-30
related:
  - /guides/video: 이미지를 클립으로 만들기
  - /guides/pricing: 이미지별 요금
  - /errors/task-failures: 이미지가 실패했을 때 할 일
---

## 프롬프트 보내기 {#send-a-prompt}

`POST /v1/text_to_image`는 모델, 프롬프트, 그리고 픽셀 크기인 `ratio`를 받습니다. 가장 저렴하게 시작하는 방법 중 하나입니다.

::sample quickstart-image

모델마다 크기 목록이 다릅니다. 모델이 알아서 고르는 `auto`를 받는 모델도 있습니다.

::playground

## 더 세밀하게 만들기 {#get-more-detail}

그림에 얼마나 공을 들일지처럼 설정이 더 많은 모델도 있습니다.

::sample text-to-image

## 참조 이미지 사용하기 {#use-reference-images}

인물, 제품, 스타일 사진을 `referenceImages`에 추가하세요. 각각에 `tag`를 붙이고 프롬프트에서 `@`와 함께 쓰세요. [참조 이미지로 이미지 만들기](/guides/using-the-api#make-an-image-from-references)를 확인하세요.

모든 모델이 태그를 읽는 것은 아닙니다. GPT Image 2.6, Seedream 5.5, Krea Image 3, MiniMax H3 Image는 대신 사진의 순서를 따릅니다.

## 이미지의 일부 편집하기 {#edit-one-part-of-an-image}

[Nano Banana 3](/models/nano_banana_3)는 이미지와 크기가 같은 마스크를 받습니다. 흰 부분은 바뀌고 검은 부분은 그대로 남습니다.

::sample nano-banana-mask

## 이미지를 레이어로 나누기 {#split-an-image-into-layers}

레이어 모델은 그림 하나를 바탕과 투명 PNG 파일로 나눕니다. 그런 다음 각 부분을 옮기거나 바꿀 수 있습니다.

::sample seedream-layers

::sample seedream-pro-layers

::sample nano-banana-layers

`output`에는 파일이, `layers`에는 각 파일이 무엇이고 어디에 놓이는지가 들어 있습니다. Seedream 모델은 반환하는 이미지마다 요금을 받습니다.

## 편집할 수 있는 디자인 만들기 {#make-a-design-you-can-edit}

[Nano Banana 3](/models/nano_banana_3)는 실제 텍스트와 도형이 담긴 SVG를 반환할 수 있습니다.

::sample nano-banana-svg

[Ideogram Vector](/models/ideogram_vector)는 가지고 있는 그림을 SVG로 바꿉니다.

::sample image-to-vector

## 실패했을 때 {#if-it-fails}

작업의 `failureCode`를 확인한 다음 [실패한 작업 해결하기](/errors/task-failures)에서 찾아보세요.
