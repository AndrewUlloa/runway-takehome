---
title: 이미지에 움직임 더하기
summary: 정지 이미지를 보내고 움직임을 설명하세요. 몇 초짜리 클립을 받습니다.
type: guide
updated: 2026-12-30
related:
  - /guides/choose-a-model: 길이, 가격, 입력 비교하기
  - /assets/inputs: 작동하는 이미지 형식과 크기
  - /errors/task-failures: 클립이 실패했을 때 할 일
---

## 필요한 것 {#what-you-need}

- `RUNWAYML_API_SECRET`에 설정한 키. 없다면 [계정을 만드세요](/guides/setup).
- JPEG, PNG 또는 WebP 이미지. 공개된 HTTPS 주소에 있거나 [업로드한 파일](/assets/uploads)이어야 합니다.

## 이미지 전달하기 {#provide-the-image}

이미지가 첫 프레임이 됩니다. 비율이 다르면 API가 가운데를 기준으로 자르므로, 동영상과 비율이 비슷한 이미지를 고르세요. 그림 위에 로고, 워터마크, 글자가 있는 이미지는 피하세요.

## 요청 보내기 {#send-the-request}

그림에 보이는 것이 아니라 움직이는 것을 설명하세요. 이 샘플은 작고 빠른 모델을 사용합니다.

::sample quickstart-video

::sample image-to-video

::playground

## 클립 받기 {#get-the-clip}

API가 작업 ID로 응답합니다. [작업](/guides/task-lifecycle)이 성공하면 `output`에 동영상 링크가 들어 있습니다.

::result

> [!INFO] 출력 링크는 만료됩니다
> 링크는 24~48시간 후 작동하지 않습니다. [파일을 자체 저장소에 저장하세요](/assets/outputs).

## 참조 자료로 동영상 이끌기 {#guide-the-video-with-references}

이미지, 클립, 소리를 참조 자료로 받는 모델도 있습니다. 프롬프트에서 `@hero`나 `@Video1`처럼 `@`를 붙여 부르세요. 이 요청은 [PixVerse V7](/models/pixverse_v7)을 사용합니다.

::sample reference-everything

## 프롬프트 하나에 여러 장면 쓰기 {#write-several-shots-in-one-prompt}

각 장면을 시간과 함께 나열하고, 그대로 유지할 것을 적으세요. 이 요청은 [Kling 4.0](/models/kling_4)을 사용합니다.

::sample multi-shot-prompt

## 먼저 저렴하게 시험하기 {#try-it-cheaply-first}

[Seedance 2.5](/models/seedance2_5)와 [Kling 4.5](/models/kling_4_5)는 작은 초안을 더 저렴하게 만들 수 있습니다. 마음에 드는 것이 있으면 그 작업의 ID로 1080p로 완성하세요.

::sample seedance-draft

::sample seedance-finish-draft

초안과 완성된 동영상 모두 요금이 부과됩니다. Seedance 초안은 7일 안에, Kling 초안은 14일 안에 완성하세요.

## 가지고 있는 동영상 편집하기 {#edit-a-video-you-have}

[Aleph 2.0](/models/aleph2)은 프롬프트에 따라 클립을 바꿉니다. 원본의 길이와 크기를 1080p까지 유지합니다. 클립은 2~30초, 초당 30프레임 이하여야 합니다.

::sample video-to-video

[Seedance 2.5](/models/seedance2_5)도 클립을 편집하거나 마지막 프레임부터 이어 갈 수 있습니다. `mode`를 `edit`이나 `extend`로 설정하세요.

::sample seedance-edit

## 내 연기로 캐릭터 움직이기 {#move-a-character-with-your-own-acting}

[Act-Two](/models/act_two)는 사람을 찍은 동영상의 움직임을 캐릭터에 옮깁니다.

::sample character-performance

## 실패했을 때 {#if-it-fails}

작업의 `failureCode`를 확인하세요. `ASSET.INVALID`는 이미지가 모델에 맞지 않는다는 뜻입니다. `SAFETY`로 시작하는 코드는 프롬프트나 이미지가 차단되었다는 뜻입니다. 나머지는 [실패한 작업 해결하기](/errors/task-failures)를 확인하세요.

터미널에서는 명령이 `Code:` 뒤에 이 코드를 출력합니다.

작업이 시작되지 않고 `402`가 나오면 조직의 크레딧이 떨어진 것입니다. [크레딧을 추가](/console/billing)한 다음 다시 보내세요. 이 상태는 [제안](/errors/errors#when-credits-run-out)하는 것입니다.
