---
title: API 시작 가이드
summary: Runway Dev로 AI 동영상을 생성하는 방법을 알아보세요. 단계별 가이드를 따라 Runway와 ByteDance, Kling, OpenAI, Alibaba 등 다른 주요 연구소의 모델을 앱에 통합하세요.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: 작업 상태별 의미
  - /assets/inputs: 보낼 수 있는 파일과 크기
  - /api-details/sdks: 메서드 하나로 결과 기다리기
---

시작하기 전에 [Runway Dev 계정](/guides/setup)을 만들어야 합니다.

## API와 통신하기 {#talking-to-the-api}

[플레이그라운드](/playground)에서 코드를 테스트하거나 아래 예제를 따라 시작할 수 있습니다.

**동영상 생성하기**

이 예제에서는 `seedance2_5` 모델을 사용하여 `A timelapse on a sunny day with clouds flying by`라는 텍스트 프롬프트로 이미지에서 동영상을 생성합니다. 앱에 적용할 때는 `promptImage`를 이미지 URL로, `promptText`를 직접 작성한 텍스트 프롬프트로 바꾸세요.

**Node**

먼저 Runway SDK를 설치하세요. npm으로 설치할 수 있습니다.

```sh 터미널
npm install --save @runwayml/sdk
```

이제 코드에서 SDK를 가져와 요청을 시작할 수 있습니다.

::sample image-link-to-video

**Python**

먼저 Runway SDK를 설치하세요. pip으로 설치할 수 있습니다.

```sh 터미널
pip install runwayml
```

이제 코드에서 SDK를 가져와 요청을 시작할 수 있습니다.

```python Python
from runwayml import RunwayML, TaskFailedError

client = RunwayML()

# Create a new image-to-video task using the "seedance2_5" model
try:
  task = client.image_to_video.create(
    model='seedance2_5',
    # Point this at your own image file
    prompt_image='https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg',
    prompt_text='A timelapse on a sunny day with clouds flying by',
    ratio='1280:720',
    duration=5,
  ).wait_for_task_output()

  print('Task complete:', task)
except TaskFailedError as e:
  print('The video failed to generate.')
  print(e.task_details)
```

**cURL**

아직 코드를 작성할 준비가 되지 않았다면 cURL로 API를 테스트할 수 있습니다.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "promptImage": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "promptText": "A timelapse on a sunny day with clouds flying by",
    "model": "seedance2_5",
    "ratio": "1280:720",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

이 명령은 "seedance2_5" 모델을 사용하여 이미지를 동영상으로 변환하는 작업을 시작합니다. 터미널에 작업 ID가 포함된 JSON 응답이 표시되며, 이 ID로 작업 상태를 조회할 수 있습니다.

### base64로 인코딩된 이미지를 데이터 URI로 업로드하기 {#uploading-base64-encoded-images-as-data-uris}

외부 URL을 지정하는 대신 base64로 인코딩된 이미지를(데이터 URI로) 업로드할 수도 있습니다. 로컬 이미지 파일로 작업하면서 이미지를 업로드하기 위한 추가 네트워크 왕복을 피하고 싶을 때 유용합니다.

이렇게 하려면 `promptImage` 필드에 URL 대신 base64로 인코딩된 이미지 문자열을 데이터 URI로 전달하면 됩니다. 파일 유형과 크기 제한에 대한 자세한 내용은 [입력](/assets/inputs) 페이지를 참고하세요.

::sample image-file-to-video

### 텍스트를 동영상으로(입력 이미지 없음) {#text-to-video-without-an-input-image}

Seedance 2.5는 입력 이미지 없이 텍스트만으로도 동영상을 생성합니다. 텍스트 전용 요청은 `POST /v1/text_to_video`(Node의 `client.textToVideo`, Python의 `client.text_to_video`)로 보내세요. `POST /v1/image_to_video`에는 `promptImage`가 필요합니다.

::sample home-text-to-video

**이미지 생성하기**

이 예제에서는 `gen4_image` 모델을 사용하여 그림 "별이 빛나는 밤"의 스타일로 렌더링한 에펠탑 이미지를 생성합니다. 에펠탑과 "별이 빛나는 밤"의 참조 이미지를 전달하고, `promptText`로 에펠탑을 "별이 빛나는 밤" 스타일로 렌더링하도록 지정합니다. 텍스트 프롬프트에서는 참조 이미지의 `tag`를 가리키는 @멘션 구문으로 참조 이미지를 언급할 수 있습니다.

::sample image-with-references

**cURL**

아직 코드를 작성할 준비가 되지 않았다면 cURL로 API를 테스트할 수 있습니다.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "promptText": "@EiffelTower painted in the style of @StarryNight",
    "model": "gen4_image",
    "ratio": "1920:1080",
    "referenceImages": [
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
        "tag": "EiffelTower"
      },
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1513px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "tag": "StarryNight"
      }
    ]
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

### base64로 인코딩된 이미지를 데이터 URI로 업로드하기 {#uploading-base64-encoded-images-as-data-uris-1}

외부 URL을 지정하는 대신 base64로 인코딩된 이미지를(데이터 URI로) 업로드할 수도 있습니다. 로컬 이미지 파일로 작업하면서 이미지를 업로드하기 위한 추가 네트워크 왕복을 피하고 싶을 때 유용합니다.

이렇게 하려면 `referenceImage` 객체의 `uri`에 URL 대신 base64로 인코딩된 이미지 문자열을 데이터 URI로 전달하면 됩니다. 파일 유형과 크기 제한에 대한 자세한 내용은 [입력](/assets/inputs) 페이지를 참고하세요.

이 예제에서는 `gen4_image` 모델을 사용하여 카메라를 바라보는 토끼 이미지를 생성합니다. 토끼 참조 이미지를 제공하고 `promptText`에서 @멘션 구문으로 참조합니다. 또한 모델이 출력 이미지의 스타일에 사용할 태그 없는 참조 이미지도 제공합니다.

::sample image-with-file-reference

## 요청 태그 {#request-tags}

`X-Runway-Tags` 헤더로 맞춤 태그를 설정하여 요청의 크레딧을 팀, 환경, 프로젝트 등에 할당할 수 있습니다.

```sh 요청 태그
-H "X-Runway-Tags: team:growth,env:prod"
```

SDK에서는 요청 옵션(Node의 `headers`, Python의 `extra_headers`)으로 이 헤더를 전달하세요. 태그 규칙과 크레딧 사용량에서 라벨을 다시 읽는 방법은 [요청 태그](/usage/request-tags)를 참고하세요.

## 추가 자료 {#additional-resources}

* **[Runway Skills 저장소](https://github.com/runwayml/skills)** - Runway Dev용 도구, 코드 예제, 에이전트 스킬
