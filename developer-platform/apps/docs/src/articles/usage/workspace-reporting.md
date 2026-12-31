---
title: Export Workspace Usage, Members, and Audit Logs
summary: Pull per-generation credit usage, a snapshot of members, and audit log history for the Runway web app workspaces your organization administers. Use the API for chargeback, seat reconciliation, audit pipelines, and security reviews.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Report on API usage instead
  - /guides/enterprise: Get access
  - /errors/errors: Handle a 429
---

> [!NOTE] Enterprise plans only
> These endpoints only work for organizations on an enterprise plan. Requests from any other project return `401`.

Four endpoints report on the Runway web app workspaces your API project is linked to: one row per generation with the credits it cost, one row per member with their role and status, and audit log entries as a list or one at a time with full detail.

The usual reasons to use them:

* Charging credits back to the client or cost center that spent them.
* Reconciling who holds a seat, and catching people who should have been offboarded.
* Feeding audit events into the log and security tooling you already run.
* Pulling a complete trail of Runway activity for a security review.

For one-off answers, use the web app: [Enterprise Analytics](https://help.runwayml.com/hc/en-us/articles/27339017751699-Enterprise-Analytics) and [Enterprise Audit Logs](https://help.runwayml.com/hc/en-us/articles/53089650822803-Enterprise-Audit-Logs) both filter on screen and export to CSV. The API is for keeping something in sync without a person in the loop.

`/v1/organization/usage` is different: it reports what this API project spent on its own calls. Web app credits and API credits are [separate pools](https://help.runwayml.com/hc/en-us/articles/50683115755155-Runway-API-FAQs). To label that API spend and break it down by team or campaign, see [Request tags](/usage/request-tags).

> [!NOTE] Tip
> For exact parameter and field definitions, see the [API reference](/api).

## Before you start

The API project has to be [linked to a Runway account](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts): generate a one-time code in the developer portal under Manage → Connections, then paste it into the web app.

Whoever creates that link sets what the API project can read:

* A link created by a person covers every organization workspace where that person is an [admin](https://help.runwayml.com/hc/en-us/articles/43200006470163-Role-permissions-table).
* A link created while acting as a workspace covers that one workspace.

You cannot widen that scope from the API. With no link, requests fail with `400` and `No workspace is linked to this API project.`

Every request needs the standard headers:

```sh Headers
Authorization: Bearer $RUNWAYML_API_SECRET
X-Runway-Version: 2024-11-06
```

## Export a month of credit usage

`/v1/organization/webapp/usage` returns one row per generation, newest first. Both `from` and `to` are required here. `from` is inclusive, `to` is exclusive.

::sample month-of-usage

**Node**

No SDK has a typed method for these, so use the client's generic `get`:

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const page = await client.get('/v1/organization/webapp/usage', {
  query: { from: '2026-01-01T00:00:00Z', to: '2026-02-01T00:00:00Z' },
});
```

Each row says who generated what, where, and at what cost:

::sample workspace-usage-response

A few fields need care:

* `transactionId` is unique to the row and stable across requests, so use it to drop duplicates when pulls overlap.
* `taskId` is the generation the row belongs to. A charge and its refunds share it, and it is `null` for App Studio usage, which has no generation.
* `type` is `charge` or `refund`. A refund is its own row with negative `credits`, so summing `credits` nets refunds out.
* `email` becomes empty once that person's account is permanently deleted, so key your reports on `userId`.
* `timestamp` is when the generation was charged, which is what a bill reconciles against.
* `unit` is always `credits`.

`status`, `outputType` and `outputCount` describe the generation as it is when you ask, not when it was charged, so `status` can change between pulls. Upsert on `transactionId` if you store rows. A refund row carries the generation's `status` too, so a refund does not mean the generation failed. `outputCount` is the number of files the generation returned, including ones deleted later, and is `0` when it returned none, for example while it runs or after it failed. All three are `null` when `taskId` is `null` or the generation no longer exists, and `outputType` is also `null` when the type was never recorded. The [API reference](/api) lists the values `status` and `outputType` can take.

`projectId` and `projectName` say which web app project the generation was made in. This is a project inside a workspace, not your API project. Both are `null` when no project is recorded for the row, which includes work done outside a project, App Studio usage, and generations made before project tracking was rolled out (late May to mid-August 2026). `projectName` is the project's current name, so group on `projectId`. Archived and deleted projects keep both values.

These are raw rows rather than summaries. There is no aggregate endpoint; totals like credits per workspace or active users per month are yours to compute, which is what the chargeback example below does.

## Page through every row

All three list endpoints share one envelope: `data`, `hasMore`, `nextCursor`. `limit` accepts 1 to 100, default 50. For the next page, send `nextCursor` back as `cursor` with the same filters. Treat cursors as opaque strings and pass them through verbatim. You are done once `hasMore` is `false` and `nextCursor` is `null`.

::sample roll-up-usage

A busy month runs to thousands of rows, so mind the rate limit below.

## Report on specific workspaces

Two optional filters work on all three list endpoints. `workspaceIds` takes up to 50 comma-separated IDs and defaults to every workspace the linked account administers. An ID outside your scope fails the whole request with `400`: a typo cannot quietly narrow a report. `organizationId` picks the [organization](https://help.runwayml.com/hc/en-us/articles/40261817303699-Organization-spaces-for-Enterprise): optional with one linked, required with several. Add either to any of the three list requests:

::sample usage-for-workspaces

## Roll usage up for chargeback

Every row carries `workspaceId` and `credits`, so a chargeback report is a group-by over the rows you already have:

Which gives you the numbers to invoice against:

::sample usage-totals-response

Group by `projectId` for a per-project breakdown, by `email` for a per-person one, or by `tool` to see where the spend goes. Enterprise credits come from [one shared pool](https://help.runwayml.com/hc/en-us/articles/32117491177619-Enterprise-Credits); how you split them is your call.

## Take a snapshot of workspace members

`/v1/organization/webapp/members` returns one row per person per workspace: current members, pending invites, and members who were removed. It describes each workspace as it is when you call it, so there is no `from` or `to`.

::sample member-snapshot

Each row says who the person is, which workspace the row is for, their role, and whether they are still a member:

::sample workspace-members-response

`status` and `deactivationReason` together describe where each membership stands:

| `status` | `deactivationReason` | What it means |
| - | - | - |
| `active` | `null` | A member of the workspace. |
| `invited` | `null` | Invited, and the invite is not accepted yet. |
| `deactivated` | `removed` | Was a member, and was removed from the workspace. |
| `deactivated` | `invite_ended` | The invite was declined or revoked. The two are recorded the same way. |
| `deactivated` | `suspended` | The person's Runway account is suspended. |

A few fields need care:

* Someone in several workspaces has one row per workspace. Group by `userId`, or `email` for an invite with no `userId`, to count people.
* `membershipId` is unique to the row and stable across requests, so use it to update stored rows.
* `userId` is `null` for an invite to an email with no Runway account yet. Otherwise, key your reports on it: it stays the same when the email changes.
* `role` is `viewer`, `editor`, `admin`, or `non-generating-admin` (Billing Admin).
* People whose Runway account was deleted are left out.

`deprovisionedAt` is approximately when the membership ended: its last change. It is `null` while the membership hasn't ended, including for a suspended account. `lastActiveDate` is the last UTC date the person used Runway in any workspace, so it can be later than `deprovisionedAt`. It is a date, not a login time; for exact logins, read `UserLogin` and `SSOLogin` audit events. `lastActiveDate` is `null` for anyone who never accepted their invite or has no recorded activity.

Rows are ordered by `membershipId`.

## Read the audit log

`/v1/organization/webapp/audit_logs` returns the same events an admin sees under Organization Settings → Audit Logs, newest first, with the same envelope and filters. `from` and `to` are optional here. Omit both to walk the full history backwards.

Two filters are specific to it. `actions` takes up to 50 audit actions and rejects unsupported values with `400`. `actorEmails` takes up to 50 emails, and an address Runway does not recognize returns an empty page rather than an error.

Supported actions cover logins and SSO provisioning, membership changes, asset and sharing activity, and billing events, including `AssetDownloaded` and `CreditsTransferred`. The [API reference](/api) lists every accepted value.

::sample audit-log-filter

::sample audit-log-response

`actorUsername` and `actorEmail` can both be `null`, so do not depend on either to identify the actor. `actorDeleted` means that person has since been deleted.

## Get the full detail for one event

For everything recorded about one event, fetch it by `eventId`:

::sample audit-log-event

You get the list fields plus action-specific `metadata` and the request details an investigation needs:

::sample audit-event-response

`metadata` uses readable keys such as `Invited member` and `Previous role`, and only the keys relevant to that action appear, so read it defensively.

This endpoint takes `organizationId` too. A missing event and an event outside your scope both return `404`, so a `404` is not proof that nothing happened.

## Run it on a schedule

For a nightly export, ask for a closed time window rather than saving a cursor between runs. A cursor is only valid with the filters it was issued alongside:

::sample usage-for-one-day

Because `to` is exclusive, consecutive windows meet without double counting the boundary row.

Audit logs allow another approach: start at the newest entry and stop paging once you reach an `eventId` you already stored.

The members endpoint has no time window. Pull every page on each run and replace the previous snapshot. To track changes over time, keep each run's copy and compare them.

## Errors and rate limits

Each endpoint allows 10 requests every 10 seconds per API project, then answers `429 Too Many Requests`. A short sleep between pages keeps a paging loop under it.

| Status | What it means |
| - | - |
| `400` | A validation failure in `from`, `to`, `cursor`, `actions`, `workspaceIds`, `organizationId`, or `actorEmails`. Also: no linked account, a missing `organizationId` when several are linked, or a workspace out of scope. |
| `401` | A missing or invalid API key, an organization not on an enterprise plan, a linked account with no organization workspace, or an `organizationId` not linked to this project. |
| `404` | The audit log entry does not exist or is not visible to your linked workspaces. Detail endpoint only. |
| `429` | Rate limit exceeded. |

Follow the guidance on [handling errors](/errors/errors) so a scheduled export survives the occasional `429` without losing a day of data.
