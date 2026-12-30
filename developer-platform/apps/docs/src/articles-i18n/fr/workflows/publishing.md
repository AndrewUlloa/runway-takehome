---
outdated: true
title: Publier un workflow
summary: Associez votre espace de travail Runway à votre projet, puis publiez un workflow pour que votre code puisse l’appeler.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: Lancer ce que vous avez publié
  - /usage/organizations-and-roles: Qui peut associer un espace de travail
---

## Associer votre espace de travail {#link-your-workspace}

Vous ne le faites qu’une fois. Il faut un administrateur du projet de développement et un administrateur de l’espace de travail. Ce peut être la même personne.

1. Dans le portail développeur, ouvrez **Manage**, puis **Connections**. Choisissez **Get started** et copiez le code. Il fonctionne une seule fois, pendant six heures.
2. Dans l’[application Runway](https://app.runwayml.com/workflows), ouvrez **Workspace Settings**. À côté de **Developer account**, choisissez **Link** et collez le code.

Avec un forfait Enterprise, la seconde étape se fait dans **Organization Settings**. Un espace de travail ne peut être associé qu’à un seul projet.

## Le publier {#publish-it}

Vous devez être Editor ou Admin de l’espace de travail.

1. Testez le workflow dans l’application Runway jusqu’à ce que le résultat vous plaise.
2. Choisissez **Publish**, puis **Publish new endpoint**.
3. Choisissez les entrées et les sorties à afficher. Votre code ne reçoit que les sorties affichées.

Si un message indique que des fichiers appartiennent à un autre espace de travail, clonez le workflow dans le vôtre et publiez le clone.

> [!WARNING] Une entrée masquée n’est pas secrète
> Masquer une entrée la retire seulement du formulaire du portail développeur. Toute personne qui a une clé du projet peut encore la lire et la modifier : n’y mettez pas de texte privé.

## Trouver l’ID {#find-the-id}

Ouvrez **Workflows** dans le portail développeur. Chaque version a un **Endpoint ID** : c’est l’ID que votre code envoie. La page de la version montre aussi l’ID de chaque entrée, un formulaire pour la tester et du code à copier.

## Passer à une nouvelle version {#move-to-a-new-version}

1. Publiez à nouveau. Vous obtenez un nouvel ID.
2. Testez la nouvelle version.
3. Changez l’ID dans les réglages de votre application.

Gardez l’ID dans un réglage plutôt que dans votre code, pour revenir en arrière sans nouvelle version de l’application. Les anciennes versions restent disponibles, et `GET /v1/workflows` les liste toutes.
