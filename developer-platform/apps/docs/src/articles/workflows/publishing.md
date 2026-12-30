---
title: Publish a workflow
summary: Link your Runway workspace to your project, then publish a workflow so your code can call it.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: Run what you published
  - /usage/organizations-and-roles: Who can link a workspace
---

## Link your workspace

You do this once. You need an admin of the developer project and an admin of the workspace. One person can be both.

1. In the developer portal, open **Manage**, then **Connections**. Choose **Get started** and copy the code. It works once, for six hours.
2. In the [Runway app](https://app.runwayml.com/workflows), open **Workspace Settings**. Beside **Developer account**, choose **Link** and paste the code.

On an Enterprise plan, the second step is in **Organization Settings**. A workspace can be linked to one project only.

## Publish it

You need to be an Editor or Admin of the workspace.

1. Test the workflow in the Runway app until you like the result.
2. Choose **Publish**, then **Publish new endpoint**.
3. Choose which inputs and outputs to show. Your code only receives the outputs you show.

If it says that some files belong to another workspace, clone the workflow into yours and publish the clone.

> [!WARNING] A hidden input isn't a secret
> Hiding an input only takes it off the form in the developer portal. Anyone with a key for the project can still read and change it, so don't keep private text in one.

## Find the ID

Open **Workflows** in the developer portal. Each version has an **Endpoint ID**, which is the ID your code sends. The version's page also shows the ID of each input, a form to test it, and code to copy.

## Move to a new version

1. Publish again. You get a new ID.
2. Test the new version.
3. Change the ID in your app's settings.

Keep the ID in a setting rather than in your code, so you can go back without a release. Old versions stay available, and `GET /v1/workflows` lists them all.
