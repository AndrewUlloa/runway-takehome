---
title: Exemples d’applications
summary: Des applications Runway qui fonctionnent, à copier, lancer et modifier.
type: guide
updated: 2026-12-30
related:
  - /characters/quickstart: Lancer la première étape par étape
  - /guides/quickstart: Créer une vidéo sans application
  - /api-details/sdks: Installer un SDK dans votre projet
---

## Commencer par un appel {#start-with-a-call}

Cette application place un appel vidéo avec un personnage sur une page web.

::sample start-from-a-characters-template--next-js

::sample start-from-a-characters-template--without-react

Pour copier une autre application de la même collection, remplacez `nextjs-simple` par son nom ci-dessous.

## Characters {#characters}

| Application | Ce qu’elle montre | Créée avec |
| --- | --- | --- |
| [nextjs-simple](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) | Un appel, avec le moins de code possible | Next.js |
| [nextjs-client-events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) | Un quiz où le personnage [modifie la page](/characters/tools/client-tools) | Next.js |
| [nextjs-rpc-weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) | Un guide météo qui [interroge votre serveur](/characters/tools/server-tools) | Next.js |
| [nextjs-elevenlabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) | Un visage pour un [agent ElevenLabs](/characters/elevenlabs) | Next.js |
| [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) | Un appel sans framework | HTML et Express |
| [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) | Un appel dans une application Svelte | SvelteKit |
| [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) | Un personnage qui [rejoint une réunion](/characters/video-meeting) | Son propre dépôt |

## Autres applications {#other-apps}

Ces applications créent des images et des vidéos.

- [Application web : changement de coiffure](https://github.com/runwayml/hair-makeover-api-demo)
- [Extension Chrome : générer une vidéo à partir de n’importe quelle image](https://github.com/runwayml/chrome-extension-tutorial)
- [Extension Chrome : essayage virtuel](https://github.com/runwayml/try-on-chrome-extension)
- [Plugin Figma : générateur d’images et de vidéos](https://github.com/runwayml/figma-plugin)

## Avant d’en lancer une {#before-you-run-one}

1. Enregistrez votre [clé API](/console/keys) dans le fichier `.env` de l’application, et n’ajoutez pas ce fichier à Git.
2. Ajoutez des [crédits](/console/billing). Chaque appel passé pendant vos tests est facturé.
3. Avant de mettre une application en ligne, ajoutez un contrôle de qui peut lancer un appel.

## Lancer un exemple {#run-a-sample}

Enregistrez un exemple de n’importe quelle page sous le nom `image`, avec l’extension de votre langage, dans le même dossier que `.env`. Lancez-le ensuite.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

Pour du HTTP simple en Python, installez `httpx`.

::sample install--python-httpx

## Créer la vôtre {#build-your-own}

- [Attendre un résultat dans un serveur web](/api-details/sdks) avec Express, Koa ou Socket.IO.
- [Ajouter un appel à une application existante](/characters/integration).
- [Demander à un assistant de code](/guides/ai-tools) d’écrire la première version.
