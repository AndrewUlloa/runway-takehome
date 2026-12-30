---
title: Workflows
summary: Build several steps in the Runway app, publish them, and run them all with one request.
type: concept
updated: 2026-12-30
related:
  - /recipes: Ready-made pipelines from Runway
  - /model-routers: Choose a model for single requests
  - /usage/request-tags: See what each run cost
---

## What a workflow is

A workflow is a graph of steps, called nodes. You build it in the Runway app and connect the result of one node to the next.

| | |
| --- | --- |
| Input | Text, an image, a video or a sound to start from |
| Model | Makes an image, a video or a sound |
| LLM | Writes text, often a prompt for a later node |
| Utility | Does small jobs, such as joining clips or taking a frame from a video |

## From the app to your code

```states
# In the Runway app
Build: Connect the nodes and test them
Publish: Choose the inputs and outputs that people can see

# In your code
Run: Send the version's ID and your inputs
Collect: Read the outputs when the run ends
```

Each time you publish, you get a new version with an ID of its own. Later edits in the app don't change it, so your code keeps working until you switch to the new ID.

## When to use one

- Your steps are particular to your product, and no [recipe](/recipes) covers them.
- People who don't write code want to change the steps.
- You want one request in place of many.

A workflow runs the same steps every time. It can't skip or repeat one depending on a result. If you need that, make the calls from your own code.

## Get started

```cards
[Publish a workflow](/workflows/publishing): Link your workspace and get an ID.
[Run a workflow](/workflows/running): Send inputs, then read the outputs.
```
