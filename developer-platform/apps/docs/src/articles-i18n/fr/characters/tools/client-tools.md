---
outdated: true
title: Outils client
summary: Laissez un personnage ouvrir une fenêtre, aller à une page ou montrer quelque chose dans le navigateur.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Quand le personnage a besoin d’une réponse
  - /characters/tools/best-practices: Écrire une bonne description
---

## Décrire vos outils {#describe-your-tools}

Donnez à chaque outil un nom, une description et les valeurs dont il a besoin. La description indique au personnage quand s’en servir.

::sample let-a-character-act-on-the-page--lib-tools-ts

Avec un schéma comme celui-ci, un appel aux valeurs incorrectes est ignoré et ne peut pas casser votre page.

## Les envoyer avec la session {#send-them-with-the-session}

::sample let-a-character-act-on-the-page--lib-create-session-ts

Ce fichier existe en quatre versions. Prenez celle qui convient : vos propres outils, les actions de page de Runway, les deux, ou un outil client avec un outil serveur.

## Réagir dans la page {#react-in-the-page}

Placez ceci dans `AvatarCall`, `AvatarProvider` ou `AvatarSession`. `useClientEvent` écoute un seul outil, et `useClientEvents` les écoute tous.

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

Lancez un appel et posez une question liée à l’outil. La fenêtre s’ouvre pendant que le personnage continue de parler.

## Utiliser les actions de page prêtes à l’emploi {#use-the-ready-made-page-actions}

Inutile d’écrire des outils pour les actions les plus courantes. Envoyez `pageActionTools` avec la session, puis ajoutez `PageActions` à l’appel.

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

| | |
| --- | --- |
| `click` | Clique sur la partie de la page |
| `scroll_to` | Fait défiler jusqu’à elle |
| `highlight` | L’entoure d’un contour pendant un instant |

Le personnage trouve chaque partie grâce à son `id` ou à son `data-avatar-target` :

::sample let-a-character-act-on-the-page--page-targets-html

> [!WARNING] Choisissez ce qu’il peut cliquer
> Un personnage peut mal entendre. Ne rendez pas accessible un bouton qui paie, supprime ou envoie quelque chose, sauf si la page demande une confirmation.
