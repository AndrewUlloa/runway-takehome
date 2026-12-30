---
title: Quickstart
summary: Make your first generation on Runway Dev. Set up with your coding agent, or install the Runway CLI and generate from your terminal.
type: quickstart
updated: 2026-12-30
related:
  - /guides/using-the-api: Create your first generation on Runway Dev
  - /guides/models: View available models and details
  - /guides/pricing: Per-model costs
  - /api: Read about how to interact with the API
---

This quickstart takes you from a new Runway Dev account to your first generation. You choose a tool, save an API key, add credits, generate an image, and turn that image into a video. It takes about five minutes.

## Quickest start: use a coding agent

Ask your coding agent to walk you through this whole quickstart:

```text Prompt
Read https://docs.dev.runwayml.com/guides/quickstart.md and walk me through the quickstart steps.
```

## Choose your tool

### CLI (recommended)

The Runway CLI is the simplest and fastest way to get started. Each generation is one command.

On macOS and Linux:

::sample install--command-line-homebrew

Requires Node 20 or later:

::sample install--command-line-npm

For standalone binaries and other ways to install, see the [CLI installation guide](https://github.com/runwayml/cli#installation).

### Node

Call Runway from a JavaScript or TypeScript app or script with the Node SDK. Install it:

::sample install--typescript-and-javascript

### Python

Call Runway from a Python app or script with the Python SDK. Install it:

::sample install--python

### cURL

Send HTTP requests yourself, from any language, with nothing to install.

## 1. Save your API key

Create a key in the [Developer Portal](/console/keys). The key is shown once, so make sure to copy it and save it in a vault or password manager.

### With the CLI

Run this, then paste the key and press Enter:

::sample save-your-api-key--command-line

The key is not shown on screen or saved in your shell history. The CLI checks it, saves it to a profile on your computer so every later command can use it, and prints your credit balance.

If `RUNWAYML_API_SECRET` is already set in your terminal, the CLI uses that key in place of the one you saved.

### With Node, Python or cURL

In your own terminal, from your project folder, save the key to a `.env` file and keep that file out of git.

Run this, then paste the key and press Enter. The key is not shown on screen or saved in your shell history.

::sample save-your-api-key--macos-and-linux

Run this in PowerShell, then paste the key and press Enter. The key is not shown on screen.

::sample save-your-api-key--windows

## 2. Add credits

Add credits in the [Billing](/console/billing) tab of the Developer Portal.

You can check your credit balance at any time:

::sample check-your-sign-in-and-credits--command-line

## 3. Generate an image

### CLI (recommended) {#image-cli}

Use the `generate` command, specifying the model. The CLI waits for the image generation to complete and saves it as `penguin.png` in the current folder, replacing any file with that name:

```sh Terminal
runway generate --model seedream5_flash --prompt-text "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography" --ratio 1024:1024 -o penguin.png
```

### Node {#image-node}

Save this as `image.mjs`:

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

Run it. `--env-file` loads the key from `.env` (Node 20.6 or later):

```sh Terminal
node --env-file=.env image.mjs
```

### Python {#image-python}

Save this as `image.py`:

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

Run it:

```sh Terminal
python image.py
```

### cURL {#image-curl}

Load the key from `.env` into your shell, then start the task:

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

Then check the task with the `id` from the response:

```sh Terminal
curl https://api.dev.runwayml.com/v1/tasks/YOUR_TASK_ID \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 4. Turn the image into a video

Use the image from step 3 as the first frame of a video.

### CLI (recommended) {#video-cli}

Pass the `penguin.png` file from step 3, and the CLI uploads it for you. This video model supports multiple endpoints, so we'll specify `image-to-video`:

```sh Terminal
runway generate image-to-video --model seedance2_5_flash --prompt-image penguin.png --prompt-text "The penguin waddles to the edge of the ice and dives into the ocean with a splash" --ratio 960:960 --duration 5 -o penguin.mp4
```

The CLI waits for the video generation to complete and saves it as `penguin.mp4`, replacing any file with that name.

### Node {#video-node}

Save this as `video.mjs`:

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

Run it. Replace `IMAGE_URL` with the link that step 3 printed, and keep the quotes around it:

```sh Terminal
node --env-file=.env video.mjs "IMAGE_URL"
```

### Python {#video-python}

Save this as `video.py`:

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

Run it. Replace `IMAGE_URL` with the link that step 3 printed, and keep the quotes around it:

```sh Terminal
python video.py "IMAGE_URL"
```

### cURL {#video-curl}

Replace `IMAGE_URL` with the image link from the finished task in step 3, and keep the quotes around it:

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

## Next steps

- [Using the API](/guides/using-the-api)
- [Models](/guides/models)
- [Pricing](/guides/pricing)
- [API reference](/api)
- [Runway CLI](https://github.com/runwayml/cli)
