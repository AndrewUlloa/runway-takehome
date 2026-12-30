---
outdated: true
title: Créer votre compte
summary: Obtenez un projet, une clé et des crédits. Vous pourrez ensuite appeler l’API.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: Créez votre première vidéo
  - /guides/api-keys: Conserver, remplacer et désactiver des clés
  - /usage/organizations-and-roles: Décidez qui peut faire quoi
---

## Créer un projet {#create-a-project}

[Inscrivez-vous](/sign-up) avec une adresse e-mail, Google ou Apple. Nommez ensuite votre premier projet. Un projet correspond à une intégration, avec ses propres clés et son utilisation. Vos crédits et vos membres appartiennent à votre [organisation](/guides/projects-and-environments).

## Créer une clé {#create-a-key}

1. Ouvrez [Clés API](/console/keys) et créez une clé.
2. Donnez-lui un nom qui dit qui l’utilise, comme « Serveur de préproduction ». Vous pourrez ainsi désactiver la bonne plus tard.
3. Copiez-la dans un gestionnaire de mots de passe. La clé complète ne s’affiche qu’une fois.

Il faut le rôle Administrateur ou Développeur pour créer ou désactiver une clé.

> [!WARNING] Une clé appartient au projet
> Elle continue de fonctionner après le départ de la personne qui l’a créée. Désactivez aussi la clé pour mettre fin à son accès.

## Ajouter des crédits {#add-credits}

Les crédits paient les appels à l’API. Un crédit coûte 0,01 $ et l’achat minimum est de 10 $. [Ajoutez des crédits](/console/billing) avant votre première requête, car une clé sans crédits ne peut rien générer. Il faut le rôle Administrateur ou Administrateur de facturation.

## Définir la clé sur votre ordinateur {#set-the-key-on-your-computer}

Les SDK et l’outil en ligne de commande lisent la clé dans `RUNWAYML_API_SECRET`.

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

Vous pouvez aussi la garder dans un fichier `.env`. Ajoutez ce fichier à `.gitignore` pour qu’il n’arrive jamais dans votre dépôt.

::sample set-the-key-as-a-variable--env

Sur un serveur, chargez la clé depuis un gestionnaire de secrets. Ne l’écrivez jamais dans votre code.
