---
title: Create your account
summary: Get a project, a key and some credits. After that you can call the API.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: Make your first video
  - /guides/api-keys: Store, replace and disable keys
  - /usage/organizations-and-roles: Decide who can do what
---

## Create a project

[Sign up](/sign-up) with an email address, Google or Apple. Then name your first project. A project is the home of one integration, and it has its own keys and usage. Your credits and members belong to your [organization](/guides/projects-and-environments).

## Create a key

1. Open [API keys](/console/keys) and create a key.
2. Give it a name that says who uses it, such as "Staging server". You can then disable the right one later.
3. Copy it into a password manager. You see the full key once.

You need the Admin or Developer role to create or disable a key.

> [!WARNING] A key belongs to the project
> It keeps working after you remove the person who created it. Disable the key as well to end their access.

## Add credits

Credits pay for API calls. One credit costs $0.01 and the smallest purchase is $10. [Add credits](/console/billing) before your first request, because a key without credits can't generate anything. You need the Admin or Billing admin role.

## Set the key on your computer

The SDKs and the command line tool read the key from `RUNWAYML_API_SECRET`.

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

You can also keep it in a `.env` file. Add that file to `.gitignore` so it never reaches your repository.

::sample set-the-key-as-a-variable--env

On a server, load the key from a secret manager. Never write it in your code.
