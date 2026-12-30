---
title: Authentification
summary: Chaque requête contient une clé API. Gardez-la sur votre serveur, les SDK l’envoient pour vous.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Créer, remplacer ou désactiver une clé
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Corriger une clé refusée
  - /guides/mcp: Se connecter plutôt avec votre navigateur
---

## Enregistrer votre clé {#save-your-key}

[Créez une clé](/console/keys), puis enregistrez-la sous le nom `RUNWAYML_API_SECRET`. Les SDK et la ligne de commande cherchent ce nom.

Sur macOS ou Linux :

::sample set-the-key-as-a-variable--macos-and-linux

Sur Windows :

::sample set-the-key-as-a-variable--windows

## Envoyer une requête avec la clé {#send-a-request-with-it}

Cette requête lit les informations de votre organisation. Elle est gratuite, c’est donc un bon moyen de tester une clé.

::sample get-organization

Avec un SDK, vous n’écrivez jamais la clé dans votre code. Si vous appelez l’API vous-même, envoyez ces deux en-têtes avec chaque requête :

| | |
| --- | --- |
| `Authorization` | `Bearer`, une espace, puis votre clé |
| `X-Runway-Version` | `2024-11-06` |

## Gardez-la sur votre serveur {#keep-it-on-your-server}

Votre application appelle votre serveur, et votre serveur appelle Runway.

```states
# Votre application
Demander: Quelqu’un veut une vidéo
# Votre serveur
Vérifier: Cette personne y est-elle autorisée ?
Envoyer: Ajouter la clé et appeler Runway
# Runway
Traiter: Créer la vidéo
```

> [!WARNING] Une clé dans un navigateur est publique
> N’importe qui peut l’y lire, dépenser vos crédits et créer des contenus en votre nom. C’est aussi vrai pour les applications mobiles et les dépôts publics.

## Quelle clé utiliser {#which-key-to-use}

Une clé appartient à un seul projet. Elle ne voit que les tâches, les fichiers et les personnages de ce projet. Utilisez un projet distinct pour les tests, afin qu’une erreur n’atteigne pas votre application en production. [Projets et environnements](/guides/projects-and-environments) explique comment faire.

## Si la clé est refusée {#if-the-key-is-refused}

Vous recevez `401`. La clé est absente, incomplète ou désactivée. Vérifiez que la variable est définie là où votre code s’exécute, puis suivez [ces étapes](/errors/troubleshooting#youre-receiving-a-401-unauthorized-response).
