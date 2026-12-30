---
title: Request tags
summary: Label requests with a header, then split your credits by team, environment or campaign.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: What else to watch
  - /usage/workspace-reporting: Report on the Runway app instead
---

## Tag a request

Add `X-Runway-Tags` with up to 10 tags, separated by commas. A tag is one word, such as `campaign-q4`, or a key and a value, such as `team:growth`.

::sample tag-a-request

To tag everything your app sends, set the header once when you create the client. Use `default_headers` in Python or `defaultHeaders` in Node. A header on one request replaces it, so repeat the tags you want to keep.

> [!WARNING] Leave personal data out
> Tags appear in reports. Don't put names, email addresses or anything else that identifies a person in them.

## Rules for tags

| | |
| --- | --- |
| Characters | Letters, numbers and `_` `-` `.` `/` `:` |
| Length | 64 for each tag, 1,024 for the header |
| Capitals | Ignored. Runway stores tags in lowercase. |
| Key and value | Split at the first colon, so `region:us:west` has the value `us:west` |

A tag that breaks a rule returns a `400`, and nothing is generated.

Tags work on model calls, routers, recipes, Characters sessions and videos, voices and workflows. Tag a workflow once, and every generation in the run gets the tag.

## Split your usage

Ask for usage with `tags` to filter and `groupBy` to split. This keeps production, then splits it by team.

::sample usage-by-tag

::sample usage-by-tag-response

The credits with a `null` tag had no `team` tag. An amount can be negative when Runway gave back more than you spent that day.

- **`tags`** keeps requests that have every tag you list.
- **`groupBy: "tag"`** gives a total for each tag. A request with three tags counts three times, so don't add the totals together.
- **`groupBy: "tag:team"`** counts each request once, by its `team` tag.

The answer covers up to 90 days and updates every hour.

## Without code

The usage page in the developer portal filters by key, model and tag, and exports what you see as CSV.
