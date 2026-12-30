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

## Avant d’en lancer une {#before-you-run-one}

1. Enregistrez votre [clé API](/console/keys) dans le fichier `.env` de l’application, et n’ajoutez pas ce fichier à Git.
2. Ajoutez des [crédits](/console/billing). Chaque appel passé pendant vos tests est facturé.
3. Avant de mettre une application en ligne, ajoutez un contrôle de qui peut lancer un appel.

## Créer la vôtre {#build-your-own}

- [Attendre un résultat dans un serveur web](/api-details/sdks) avec Express, Koa ou Socket.IO.
- [Ajouter un appel à une application existante](/characters/integration).
- [Demander à un assistant de code](/guides/ai-tools) d’écrire la première version.
