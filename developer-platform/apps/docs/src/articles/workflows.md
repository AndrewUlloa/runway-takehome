---
title: Workflows
summary: Build a multi-step generation pipeline as a node graph in the Runway app, publish it as a private endpoint, and run every step with one API request. Each publish creates a versioned endpoint you call by ID.
type: concept
updated: 2026-12-30
related:
  - /recipes: Ready-made pipelines from Runway
  - /model-routers: Choose a model for single requests
  - /usage/request-tags: See what each run cost
---

A **Workflow** is a generation pipeline you build as a node graph in the Runway app and publish as a private endpoint on Runway Dev. One request runs every step — a language model writing prompts, image and video models, editing steps like stitching clips or adding audio — and returns the outputs you chose to expose.

## What it is

A Workflow is a graph of nodes, and each node does one thing:

* **Input nodes** hold the text, images, video, or audio the pipeline starts from.
* **Model nodes** each run one image, video, or audio model.
* **LLM nodes** run a language model that writes or rewrites text, usually prompts for later nodes.
* **Utility nodes** handle the steps in between, such as extracting a frame, stitching clips, adding audio, or parsing JSON into separate values.

You connect a node's output to an input of the same type (text, image, video, or audio) on the next node. When you publish the Workflow as an endpoint, you choose which inputs and outputs it exposes.

## How it works

Each publish creates a **version** with its own ID. Calling `POST /v1/workflows/{id}` with that ID starts an **invocation**, one run of the graph, which you poll until it finishes.

A published version keeps the graph it was published with. Editing the Workflow in the Runway app doesn't change it; publishing again creates a new version with a new ID, so your integration moves only when you change the ID it calls.

## When to use one

Use a **Workflow** when a pipeline has several steps that are specific to your product, or when people who don't write code need to tune it. Use a [Recipe](/recipes) when Runway already offers the asset you need as a prebuilt endpoint, a [Model Router](/model-routers) when you make single generation calls and want the model chosen per request, and a [base model](/guides/models) when one step on one model is enough.

A Workflow runs the same steps on every request; a graph has no conditions or loops. If whether a step runs depends on an earlier result, call the steps, or several Workflows, from your own code.

| | |
| --- | --- |
| One request per pipeline | Send the inputs once and read the outputs from one invocation, instead of chaining and waiting on each generation in your code. |
| Built and tested visually | Run nodes one at a time in the Runway app until the output is right, then publish. No code is needed to change the pipeline. |
| Versioned endpoints | Each publish gets its own ID, so you decide when your integration moves to a new version. |
| Per-node errors | If one step fails, the invocation reports which node failed and why, alongside the outputs that did finish. |

## Get started

- [Publish a Workflow](/workflows/publishing): Link a Runway app workspace to your project, publish a Workflow as an endpoint, and find its ID in the Developer Portal.
- [Run a Workflow](/workflows/running): Set inputs by node ID, wait for the invocation, and read outputs, node errors, and cost.
- [API Reference](/api): Browse the Workflows endpoints in the interactive API explorer.
