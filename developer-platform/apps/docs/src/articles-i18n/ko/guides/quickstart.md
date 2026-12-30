---
title: 빠른 시작
summary: Runway Dev에서 첫 생성을 만들어 보세요. 코딩 에이전트로 설정하거나 Runway CLI를 설치해 터미널에서 생성하세요.
type: quickstart
updated: 2026-12-30
related:
  - /guides/using-the-api: Runway Dev에서 첫 생성 만들기
  - /guides/models: 사용할 수 있는 모델과 세부 정보 보기
  - /guides/pricing: 모델별 비용
  - /api: API와 상호작용하는 방법 알아보기
---

이 빠른 시작은 새 Runway Dev 계정에서 첫 생성까지 안내합니다. 도구를 고르고, API 키를 저장하고, 크레딧을 추가하고, 이미지를 생성한 다음 그 이미지를 동영상으로 만듭니다. 약 5분이 걸립니다.

## 가장 빠른 시작: 코딩 에이전트 사용 {#quickest-start-use-a-coding-agent}

코딩 에이전트에게 이 빠른 시작 전체를 안내해 달라고 요청하세요.

```text Prompt
Read https://docs.dev.runwayml.com/guides/quickstart.md and walk me through the quickstart steps.
```

## 도구 선택하기 {#choose-your-tool}

### CLI(권장) {#cli-recommended}

Runway CLI는 가장 간단하고 빠르게 시작하는 방법입니다. 생성할 때마다 명령 하나면 됩니다.

macOS 및 Linux:

::sample install--command-line-homebrew

Node 20 이상이 필요합니다.

::sample install--command-line-npm

독립 실행 파일과 다른 설치 방법은 [CLI 설치 가이드](https://github.com/runwayml/cli#installation)를 참고하세요.

### Node {#node}

Node SDK로 JavaScript나 TypeScript 앱 또는 스크립트에서 Runway를 호출하세요. 다음과 같이 설치합니다.

::sample install--typescript-and-javascript

### Python {#python}

Python SDK로 Python 앱 또는 스크립트에서 Runway를 호출하세요. 다음과 같이 설치합니다.

::sample install--python

### cURL {#curl}

어떤 언어에서든 직접 HTTP 요청을 보내세요. 설치할 것이 없습니다.

## 1. API 키 저장하기 {#1-save-your-api-key}

[개발자 포털](/console/keys)에서 키를 만드세요. 키는 한 번만 표시되므로 반드시 복사해 보안 저장소나 비밀번호 관리자에 저장하세요.

### CLI를 사용하는 경우 {#with-the-cli}

다음을 실행한 뒤 키를 붙여넣고 Enter 키를 누르세요.

::sample save-your-api-key--command-line

키는 화면에 표시되거나 셸 기록에 저장되지 않습니다. CLI는 키를 확인하고, 이후 명령에서 사용할 수 있도록 컴퓨터의 프로필에 저장한 다음 크레딧 잔액을 표시합니다.

터미널에 `RUNWAYML_API_SECRET`이 이미 설정되어 있으면 CLI는 저장한 키 대신 그 키를 사용합니다.

### Node, Python 또는 cURL을 사용하는 경우 {#with-node-python-or-curl}

터미널의 프로젝트 폴더에서 키를 `.env` 파일에 저장하고 그 파일은 git에 포함하지 마세요.

다음을 실행한 뒤 키를 붙여넣고 Enter 키를 누르세요. 키는 화면에 표시되거나 셸 기록에 저장되지 않습니다.

::sample save-your-api-key--macos-and-linux

PowerShell에서 다음을 실행한 뒤 키를 붙여넣고 Enter 키를 누르세요. 키는 화면에 표시되지 않습니다.

::sample save-your-api-key--windows

## 2. 크레딧 추가하기 {#2-add-credits}

개발자 포털의 [결제](/console/billing) 탭에서 크레딧을 추가하세요.

크레딧 잔액은 언제든지 확인할 수 있습니다.

::sample check-your-sign-in-and-credits--command-line

## 3. 이미지 생성하기 {#3-generate-an-image}

### CLI(권장) {#image-cli}

모델을 지정해 `generate` 명령을 사용하세요. CLI는 이미지 생성이 끝날 때까지 기다린 뒤 현재 폴더에 `penguin.png`로 저장하며, 같은 이름의 파일은 바꿉니다.

```sh Terminal
runway generate --model seedream5_flash --prompt-text "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography" --ratio 1024:1024 -o penguin.png
```

### Node {#image-node}

다음을 `image.mjs`로 저장하세요.

```js image.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.textToImage
  .create({
    model: 'seedream5_flash',
    promptText: 'An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
    ratio: '1024:1024',
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

실행하세요. `--env-file`은 `.env`에서 키를 불러옵니다(Node 20.6 이상).

```sh Terminal
node --env-file=.env image.mjs
```

### Python {#image-python}

다음을 `image.py`로 저장하세요.

```python image.py
from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()  # loads the key from .env
client = RunwayML()

task = client.text_to_image.create(
  model='seedream5_flash',
  prompt_text='An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
  ratio='1024:1024',
).wait_for_task_output()

print(task.output[0])
```

실행하세요.

```sh Terminal
python image.py
```

### cURL {#image-curl}

`.env`의 키를 셸로 불러온 다음 작업을 시작하세요.

```sh Terminal
source .env

curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "model": "seedream5_flash",
    "promptText": "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography",
    "ratio": "1024:1024"
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

그런 다음 응답의 `id`로 작업을 확인하세요.

```sh Terminal
curl https://api.dev.runwayml.com/v1/tasks/YOUR_TASK_ID \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 4. 이미지를 동영상으로 만들기 {#4-turn-the-image-into-a-video}

3단계의 이미지를 동영상의 첫 프레임으로 사용하세요.

### CLI(권장) {#video-cli}

3단계의 `penguin.png` 파일을 전달하면 CLI가 업로드합니다. 이 동영상 모델은 여러 엔드포인트를 지원하므로 `image-to-video`를 지정합니다.

```sh Terminal
runway generate image-to-video --model seedance2_5_flash --prompt-image penguin.png --prompt-text "The penguin waddles to the edge of the ice and dives into the ocean with a splash" --ratio 960:960 --duration 5 -o penguin.mp4
```

CLI는 동영상 생성이 끝날 때까지 기다린 뒤 `penguin.mp4`로 저장하며, 같은 이름의 파일은 바꿉니다.

### Node {#video-node}

다음을 `video.mjs`로 저장하세요.

```js video.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.imageToVideo
  .create({
    model: 'seedance2_5_flash',
    promptImage: process.argv[2], // the image link from step 3
    promptText: 'The penguin waddles to the edge of the ice and dives into the ocean with a splash',
    ratio: '960:960',
    duration: 5,
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

실행하세요. `IMAGE_URL`을 3단계에서 출력된 링크로 바꾸고 따옴표는 그대로 두세요.

```sh Terminal
node --env-file=.env video.mjs "IMAGE_URL"
```

### Python {#video-python}

다음을 `video.py`로 저장하세요.

```python video.py
import sys

from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()
client = RunwayML()

task = client.image_to_video.create(
  model='seedance2_5_flash',
  prompt_image=sys.argv[1],  # the image link from step 3
  prompt_text='The penguin waddles to the edge of the ice and dives into the ocean with a splash',
  ratio='960:960',
  duration=5,
).wait_for_task_output()

print(task.output[0])
```

실행하세요. `IMAGE_URL`을 3단계에서 출력된 링크로 바꾸고 따옴표는 그대로 두세요.

```sh Terminal
python video.py "IMAGE_URL"
```

### cURL {#video-curl}

`IMAGE_URL`을 3단계에서 완료된 작업의 이미지 링크로 바꾸고 따옴표는 그대로 두세요.

```sh Terminal
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "model": "seedance2_5_flash",
    "promptImage": "IMAGE_URL",
    "promptText": "The penguin waddles to the edge of the ice and dives into the ocean with a splash",
    "ratio": "960:960",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 다음 단계 {#next-steps}

- [API 사용하기](/guides/using-the-api)
- [모델](/guides/models)
- [가격](/guides/pricing)
- [API 레퍼런스](/api)
- [Runway CLI](https://github.com/runwayml/cli)
