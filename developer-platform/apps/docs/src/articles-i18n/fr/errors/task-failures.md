---
outdated: true
title: Corriger une tâche en échec
summary: Lisez failureCode sur la tâche. Il indique s’il faut modifier la requête ou la renvoyer.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Les erreurs qui arrêtent une requête avant le début d’une tâche
  - /api-details/moderation: Ce que Runway vérifie et bloque
  - /assets/inputs: Les limites des fichiers que vous envoyez
---

## Trouver le code {#find-the-code}

Une tâche en échec a le statut `FAILED`, un message dans `failure` et un code dans `failureCode`. Utilisez le code dans votre programme. Le message peut changer.

## Lesquelles relancer {#which-ones-to-retry}

Dans le terminal, la commande affiche le code après `Code:`.

| Début du code | Signification | Réessayer ? |
| --- | --- | --- |
| `SAFETY` | Le prompt, un fichier ou le résultat a été bloqué | Non. Modifiez-le d’abord. |
| `INPUT_PREPROCESSING.SAFETY.TEXT` | Le prompt a été bloqué | Non. Modifiez-le d’abord. |
| `INPUT_PREPROCESSING.INTERNAL` | Le contrôle lui-même a échoué | Oui, après un délai |
| `INTERNAL.BAD_OUTPUT` | Le résultat n’était pas assez bon | Oui, après avoir modifié le prompt |
| `ASSET.INVALID` | Un fichier ne convient pas au modèle | Non. Corrigez le fichier. |
| `THIRD_PARTY.UNAVAILABLE` | Le fournisseur du modèle est indisponible | Oui, plus tard |
| `INTERNAL` | Un problème est survenu chez Runway | Oui, après un délai |

## SAFETY {#safety}

Les contrôles de Runway ont bloqué la requête ou son résultat. `SAFETY.INPUT` désigne ce que vous avez envoyé. `SAFETY.OUTPUT` désigne ce que le modèle a créé. La dernière partie, comme `TEXT`, donne un indice sur la cause. Elle peut se tromper : servez-vous-en pour enquêter, sans la montrer à vos utilisateurs.

> [!WARNING] Une entrée bloquée consomme des crédits
> Runway rend les crédits pour les autres échecs, mais pas pour `SAFETY.INPUT`. Trop de requêtes bloquées peuvent aussi [suspendre votre compte](/api-details/moderation).

## INPUT_PREPROCESSING.SAFETY.TEXT {#input-preprocessing-safety-text}

Le prompt a été bloqué avant l’exécution du modèle. Modifiez-le avant de le renvoyer.

## INPUT_PREPROCESSING.INTERNAL {#input-preprocessing-internal}

C’est le contrôle lui-même qui a échoué, pas votre prompt. Patientez un instant et envoyez la même requête.

## INTERNAL.BAD_OUTPUT {#internal-bad-output}

Le modèle a créé un résultat qui n’a pas passé le contrôle qualité de Runway. Le code le plus courant est `INTERNAL.BAD_OUTPUT.01`. Cherchez ces causes, puis réessayez :

- L’image ou la vidéo envoyée porte un logo, un filigrane ou du texte.
- Le prompt demande du texte dans l’image.
- Le prompt demande au modèle d’écrire un prompt au lieu de décrire la scène.

## ASSET.INVALID {#asset-invalid}

Un fichier ne convient pas à ce modèle. Vérifiez sa taille, sa durée et ses proportions sur la page du modèle. Le même fichier échouera de nouveau.

## THIRD_PARTY.UNAVAILABLE {#third-party-unavailable}

L’entreprise qui exploite ce modèle n’a pas pu répondre. Attendez quelques minutes. Si vous ne pouvez pas attendre, utilisez un autre modèle ou un [Model Router](/model-routers).

## INTERNAL {#internal}

Un problème est survenu chez Runway. Un code vide a le même sens. Patientez, puis renvoyez la requête.
