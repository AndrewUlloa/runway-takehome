---
title: Custom voices
summary: Design or clone a voice, then use it for speech generation or assign it to a Character.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Everything else you can do with sound
  - /characters/concepts#voice-configuration: Ready-made voices
  - /policies/usage-rules: Rules for each model
---

The Voices API lets you design a voice from a text prompt or clone one from an audio sample. Use a ready voice to generate audio-only speech or assign it to an Avatar.

## Voice design

Create a voice by describing the characteristics you want. The prompt should include details like tone, accent, pacing, and personality.

::sample design-voice

| Parameter | Type | Description |
| - | - | - |
| `name` | string | A name for the voice (max 100 characters). |
| `from.type` | `"text"` | Indicates voice design from a text prompt. |
| `from.prompt` | string | A description of the desired voice characteristics. Must be at least 20 characters. |
| `from.model` | string | The voice design model. Use `eleven_ttv_v3` (latest) or `eleven_multilingual_ttv_v2`. |

## Voice cloning

Clone a voice from an audio sample. Provide a clear recording with minimal background noise and varied tone for best results.

::sample clone-voice

The audio sample must be between 10 seconds and 5 minutes long. You can pass a public HTTPS URL or a `runway://` upload URI (up to 10 MB), or a `data:audio/...` data URI (up to 5 MB).

## Voice status

Voice creation is asynchronous. After calling `create`, poll the voice until its status is `READY`.

::sample voice-status

| Status | Description |
| - | - |
| `PROCESSING` | Voice is being generated. Poll until ready. |
| `READY` | Voice is ready. A `previewUrl` is available. |
| `FAILED` | Generation failed. Check `failureReason`. |

## Generating speech with a custom voice

Once a voice is `READY`, use its ID with the [text to speech endpoint](/api/text-to-speech). Custom voices work with `eleven_v4`, `eleven_v4_turbo`, `eleven_v3`, and `eleven_multilingual_v2`.

Send the following request body to `POST /v1/text_to_speech`, replacing the example ID with the `id` returned by the Voices API:

::sample speech-with-custom-voice

The voice must belong to the same API project as the request. Voices that are still `PROCESSING`, have failed, or have been deleted cannot be used for speech generation.

The response contains a task ID. Retrieve `GET /v1/tasks/{id}` until its status is `SUCCEEDED`, then read the generated audio URL from `output`. See [task polling and SDK helpers](/api-details/sdks).

Seed Audio uses a `reference-audio` clip instead of a saved voice ID. The speech to speech endpoint accepts preset voices only.

## Assigning a custom voice to an Avatar

Once the voice is ready, assign it to an Avatar by setting the voice type to `custom` and providing the voice ID.

::sample avatar-set-voice

You can also create a new Avatar with a custom voice directly:

::sample avatar-with-custom-voice

## Listing voices

Retrieve all custom voices for your project.

::sample voice-list

You can also manage custom voices through the [Developer Portal](/console/keys). See the [API reference](/api) for all available endpoints.
