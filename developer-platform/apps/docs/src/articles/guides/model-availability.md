---
title: Model availability
summary: A model can be new, about to retire, retired, or turned off by your admin. Its page tells you which.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Every model you can use
  - /model-routers: Change models without changing your code
  - /changelog: New and retired models
---

## What each state means

| | |
| --- | --- |
| Available | Requests work |
| Retiring | Requests work until the date on the page |
| Retired | Requests fail |
| Turned off | The model works, but not for your organization |

## Retiring

When Runway sets a date, the model's page shows a notice like this one. No model has a date right now.

> [!WARNING] Sample: this model retires on [date]
> Requests to it fail after that date. The notice names the model to move to.

1. Read the page of the new model. Its price and limits can be different.
2. Search your code and settings for the old model ID.
3. Send the same requests to both, and compare the results.
4. Change your live app before the date.

## Retired

Requests fail as soon as a model retires. Its page stays, so that old links still work and you can see what replaced it.

| | |
| --- | --- |
| [Gen-4 Aleph](/models/gen4_aleph) | Retired on July 30, 2026. Use Aleph 2.0. |
| [Gen-3 Alpha Turbo](/models/gen3a_turbo) | Retired on July 30, 2026. Use Gen-4.5 or Gen-4 Turbo. |

## Turned off by your admin

An organization can choose which models its projects use. This control is proposed. If a model is off for you, its page would say so:

> [!INFO] Sample: your admin turned this model off
> You can read about it, but requests from your organization fail. Ask an admin if you need it.

The list of models would mark it too. These models are made up:

::restricted

[See who can change this](/usage/organizations-and-roles).

## Avoid surprises

- Keep the model ID in a setting, so you can change it without a release.
- Follow the [changelog](/changelog), where new and retired models are announced.
- Use a [Model Router](/model-routers) if you don't need one exact model.
