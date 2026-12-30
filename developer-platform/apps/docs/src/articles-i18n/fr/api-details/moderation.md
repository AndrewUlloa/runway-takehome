---
outdated: true
title: Modération du contenu
summary: Runway vérifie chaque prompt, image et vidéo. Trop de requêtes bloquées peuvent entraîner la suspension de votre compte.
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: Chercher un code SAFETY
  - /policies/warnings-and-appeals: Que faire après une suspension
  - /policies/usage-rules: Les règles propres à chaque modèle
---

## La règle {#the-rule}

Tout le contenu d’une requête est vérifié, ainsi que le résultat. Runway indique [ce qu’il bloque](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked) dans son centre d’aide.

## Ce qui se passe {#what-happens}

- La tâche se termine avec le statut `FAILED` et un `failureCode` qui commence par `SAFETY`.
- Un prompt ou un fichier bloqué consomme des crédits.
- La même requête sera de nouveau bloquée : ne la relancez pas.
- De nombreuses requêtes bloquées peuvent entraîner la suspension de votre compte.

## Protéger votre compte {#protect-your-account}

Si des personnes écrivent des prompts dans votre application, elles peuvent faire suspendre votre compte. Vérifiez ce qu’elles envoient avant de le transmettre.

1. Passez chaque prompt et chaque image dans le service de modération de votre choix.
2. Quand Runway bloque une requête, demandez à la personne de la modifier.
3. Comptez les blocages pour chacun de vos utilisateurs, et arrêtez ceux qui insistent.

## Autoriser les personnalités publiques {#allow-public-figures}

Les requêtes d’image et de vidéo passent par des contrôles automatiques. Pour être moins strict avec les personnalités publiques reconnaissables, réglez `publicFigureThreshold` dans `contentModeration` sur `low`. Les autres contrôles restent actifs.

## Demander un réexamen {#ask-for-a-review}

Si votre compte est suspendu, [demandez un réexamen](/policies/warnings-and-appeals). Écrivez depuis l’adresse e-mail avec laquelle vous vous connectez.
