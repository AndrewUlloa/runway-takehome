---
title: API versions
summary: Every request names a version by its date. Yours stays the same until you change it.
type: reference
updated: 2026-12-30
related:
  - /api-details/versions/2024-11-06: What changed in the current version
  - /api-details/sdks: SDKs send the version for you
---

## Name the version

Send `X-Runway-Version: 2024-11-06` with each request. The SDKs do this for you.

The `/v1/` in each address isn't the version. It stays the same when a new version comes out.

## When a new version comes out

New models, endpoints and optional fields join the current version. You get them without changing anything.

A new date appears only when a change could break your code, such as:

- a field gets a new name
- a field takes a different type of value
- a feature is removed

## How long a version lasts

An old version works for four months after the next one comes out. Requests that name it may be refused after that.

## Move to a new version

1. Read what changed.
2. Install the new major version of the SDK. Its types point to the lines you need to change.
3. Test in staging with the new version, then release.
