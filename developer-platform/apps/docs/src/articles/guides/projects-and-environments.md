---
title: Projects and environments
summary: Use one project for each app. Give testing and production a key each, or a project each.
type: concept
updated: 2026-12-30
related:
  - /usage/organizations-and-roles: Decide who can do what
  - /guides/api-keys: Create and replace keys
  - /usage/request-tags: Split usage inside one project
---

## What a project holds

A project has its own members, keys, credits, limits and usage. Nothing is shared between projects.

## Choose how to separate your environments

| Compare | One project, a key for each | A project for each |
| --- | --- | --- |
| Credits | One balance | A balance for each |
| Limits | Shared, so a test can slow down production | Separate |
| Usage | Filter by key or [tag](/usage/request-tags) | Read each project |
| Members | The same people | Different people if you like |
| Best for | Small teams and early work | Apps with real users |

## Set up staging and production

1. Create a project for each, such as "Acme staging" and "Acme production".
2. Add a small balance to staging. It also limits what a mistake can cost.
3. Create one key in each project, named after the server that uses it.
4. Store both under the same name, `RUNWAYML_API_SECRET`, in each server's own settings. Your code then stays the same.

A new project starts on [Tier 1](/usage/tiers), so buy credits for production before you launch.
