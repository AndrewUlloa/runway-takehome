---
title: API keys
summary: A key lets your server call the API and spend your credits. You see the full key once.
type: guide
updated: 2026-12-30
related:
  - /guides/setup: Set the key on your computer
  - /guides/go-live: Check your keys before launch
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Fix a key that doesn't work
---

## Create a key

1. Open [API keys](/console/keys). You need the Admin or Developer role.
2. Name the key after the server or person that uses it.
3. Copy it straight into your secret manager. If you lose it, create another.

## Keep it on your server

Anyone with the key can spend your credits, and you are responsible for what they make. Never put a key in a browser, a mobile app, a repository or a chat. Your app should call your own server, and your server calls Runway.

## Replace a key

Two keys can work at the same time, so your app never has to stop.

1. Create a new key.
2. Put it in your server's settings and restart.
3. Check in [usage](/guides/usage-and-performance) that requests come from the new key.
4. Disable the old one.

## If a key leaks

Disable it first, then create another. Look at your usage for requests you don't recognize. This finds keys in a repository:

::sample find-a-leaked-key--git

## When someone leaves

Removing a person doesn't stop the keys they created, because keys belong to the project. Disable every key they could have copied.
