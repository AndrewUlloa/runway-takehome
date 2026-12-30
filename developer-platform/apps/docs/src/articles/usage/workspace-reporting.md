---
title: Workspace reporting
summary: Export usage, members and audit logs from the Runway app for every workspace you manage.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Report on API usage instead
  - /guides/enterprise: Get access
  - /errors/errors: Handle a 429
---

> [!INFO] For enterprise plans
> Other projects get a `401`.

## What you can export

| | |
| --- | --- |
| Usage | One row for each generation, with who made it and what it cost |
| Members | One row for each person in each workspace |
| Audit log | Sign-ins, changes to members, downloads, sharing and billing |

This covers the Runway app. For what your own API project spent, use [request tags](/usage/request-tags). The two have separate credits.

## Connect your workspace

1. In the developer portal, open **Manage**, then **Connections**, and create a code.
2. Paste the code into the Runway app.

If you connect as yourself, you see every workspace where you are an admin. If you connect as a workspace, you see that one only. Without a connection, requests return a `400`.

## Export a month of usage

`from` is included and `to` is not.

::sample month-of-usage

::sample workspace-usage-response

- **Store `transactionId`** and update the row if you see it again. It never changes, but `status` can.
- **Add up `credits`** to get the real cost. A refund is a row of its own with a negative number.
- **Group by `userId`,** because `email` is empty after an account is deleted.
- **Expect `null`** in `taskId` for App Studio, and in `projectId` for older work.

`projectId` is a project in the Runway app, not your API project.

## Read every page

Each answer has up to 100 rows. While `hasMore` is `true`, send `nextCursor` back as `cursor` with the same filters. The samples do this for you.

## Choose workspaces

Send up to 50 IDs in `workspaceIds`. One wrong ID returns a `400`, so a typing mistake can't hide rows from a report. If you connected more than one organization, add `organizationId` too.

::sample usage-for-workspaces

## Total the credits for each workspace

::sample roll-up-usage

::sample usage-totals-response

Group by `projectId`, `userId` or `tool` in the same way.

## List members

You get everyone as they are now, including open invitations and people who were removed.

::sample member-snapshot

::sample workspace-members-response

| status | deactivationReason | What it means |
| --- | --- | --- |
| `active` | `null` | A member |
| `invited` | `null` | Hasn't accepted yet |
| `deactivated` | `removed` | Was removed |
| `deactivated` | `invite_ended` | The invitation was declined or withdrawn |
| `deactivated` | `suspended` | Their Runway account is suspended |

Someone in three workspaces has three rows. `lastActiveDate` is the last day they used Runway anywhere, not their last sign-in.

## Read the audit log

The newest event comes first. Filter with up to 50 `actions`, or up to 50 `actorEmails`.

::sample audit-log-filter

::sample audit-log-response

## Read one event

::sample audit-log-event

::sample audit-event-response

`metadata` changes with the action, so check that a field is there before you use it. A `404` can mean that the event is outside your workspaces.

## Run it every night

Ask for one whole day at a time. The end of one day is the start of the next, so no row counts twice.

::sample usage-for-one-day

Members have no dates. Replace your copy each time, and keep the old ones if you want to see changes.

## Limits and errors

Each endpoint allows 10 requests in 10 seconds.

| Status | Cause |
| --- | --- |
| `400` | A wrong filter, no connection, or a workspace you don't manage |
| `401` | A wrong key, or a plan that isn't enterprise |
| `404` | The audit event doesn't exist, or you can't see it |
| `429` | Too many requests. Wait and try again. |
