---
title: Projects and environments
summary: Use one project for each app. Your organization pays for them all, and you can cap what each one spends.
type: concept
updated: 2026-12-30
related:
  - /usage/organizations-and-roles: Decide who can do what
  - /guides/api-keys: Create and replace keys
  - /usage/request-tags: Split usage inside one project
---

## What belongs where

| Organization | Project |
| --- | --- |
| Credits and payments | API keys |
| [Tier](/usage/tiers) and limits | Usage and past requests |
| [Members and roles](/usage/organizations-and-roles) | A monthly spending cap, if you set one |

Every project draws on the same credits and shares the same limits. More projects don't give you more of either.

> [!NOTE] Proposed
> Runway has no organizations yet. Today each project has its own credits, limits, members and keys.

## Choose how to separate your environments

| Compare | One project, a key for each | A project for each |
| --- | --- | --- |
| Spending | One cap for both | A cap for each |
| Limits | Shared, so a test can slow down production | Shared too |
| Usage | Filter by key or [tag](/usage/request-tags) | Read each project |
| Best for | Small teams and early work | Apps with real users |

## Set up staging and production

1. Create a project for each, such as "Acme staging" and "Acme production".
2. Set a low monthly cap on staging, so a mistake there can't spend the credits that production needs.
3. Create one key in each project, named after the server that uses it.
4. Store both under the same name, `RUNWAYML_API_SECRET`, in each server's own settings. Your code then stays the same.

A new organization starts on [Tier 1](/usage/tiers), so buy credits before you launch.
