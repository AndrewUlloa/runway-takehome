---
title: Projects and roles
summary: Invite people to your organization and give each one the role that fits their work.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Disable keys when someone leaves
  - /usage/autobilling: Set up by an Admin or a Billing admin
---

## What each role can do

| Action | Admin | Billing admin | Developer | Viewer |
| --- | --- | --- | --- | --- |
| See usage and past requests | Yes | Yes | Yes | Yes |
| Use the playground | Yes | Yes | Yes | No |
| Create and disable keys | Yes | No | Yes | No |
| Build routers | Yes | No | Yes | No |
| Buy credits and change autobilling | Yes | Yes | No | No |
| Set spending caps | Yes | Yes | No | No |
| Create and archive projects | Yes | No | No | No |
| Invite, change and remove members | Yes | No | No | No |

The person who creates the organization is its Owner. An Owner can do what an Admin can, and can also pass ownership to someone else.

> [!NOTE] Proposed
> Today roles belong to each project, and there is no Viewer. Billing admins can also manage members and build routers.

## Invite someone

You need to be the Owner or an Admin.

1. Open **Members** and enter their email address.
2. Choose a role. It starts as Developer.
3. For a Developer or Viewer, choose which projects they can open.
4. They accept from their account, or create one first.

If you invite the same person again, the new invitation replaces the old one.

## Change a role

Open the menu beside the person in **Members** and choose **Edit role**.

## Remove someone

Use the same menu. Anyone except the Owner can also leave on their own. An Owner has to pass ownership on first.

> [!WARNING] Their keys keep working
> A key belongs to the project, not to the person. [Disable the keys](/guides/api-keys) they had as well.
