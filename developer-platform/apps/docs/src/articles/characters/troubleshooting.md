---
title: Troubleshooting
summary: Debugging tips for Runway Avatars integrations.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#troubleshooting: When a tool doesn't run
  - /errors/errors: What each HTTP status means
  - /errors/task-failures: What each failure code means
---

## Debugging tips

### Enable verbose logging

Add error handlers to capture detailed information:

::sample choose-what-the-call-shows--components-calls-tsx

### Check Session state

Use the `useAvatarSession` hook to monitor connection state:

::sample choose-what-the-call-shows--components-debuginfo-tsx

### Test with minimal setup

Isolate issues by testing with the simplest possible configuration.

```bash React:
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

```bash Not using React:
npx degit runwayml/avatars-sdk-react/examples/vanilla-js test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

See also [Not using React?](/characters/integration#not-using-react) on the integration guide.

If the example works but your integration doesn't, compare the implementations to find differences.

### Webcam, screen share, and permissions

Webcam and screen capture need a [secure context](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) (HTTPS or `localhost`). On plain HTTP (except `localhost`), the browser may not offer camera or display capture at all.

For component options and examples, see the [Webcam & Screen Sharing](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md#webcam--screen-sharing) section of the React SDK README and the [integration guide](/characters/integration#webcam-and-screen-sharing).

## Getting help

| Resource | Description |
| - | - |
| [Developer Portal](/console/keys) | Manage Avatars, view logs, access dashboard |
| [SDK Repository](https://github.com/runwayml/avatars-sdk-react) | Report bugs, view examples, check releases |
| Account Support | Contact your Runway account manager for support |

When reporting issues, include:

* Browser and version
* SDK version (`npm list @runwayml/avatars-react` or `npm list @runwayml/avatars`)
* Error messages from browser console
* Session ID (if available)
* Steps to reproduce
