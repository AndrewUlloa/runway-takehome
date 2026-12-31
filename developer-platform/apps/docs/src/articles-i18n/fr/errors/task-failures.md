---
title: Gérer les échecs de tâches
summary: Résolvez les échecs de tâches sur Runway Dev. Découvrez les erreurs de génération courantes, les stratégies de nouvelle tentative et la gestion des requêtes vidéo IA échouées.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Les erreurs qui arrêtent une requête avant le début d’une tâche
  - /api-details/moderation: Ce que Runway vérifie et bloque
  - /assets/inputs: Les limites des fichiers que vous envoyez
---

Lorsqu’une tâche échoue, le [point de terminaison de récupération d’une tâche](/api/get-task) renvoie un `failureCode` qui indique le problème survenu pendant le traitement.

## Échecs `SAFETY` {#safety-failures}

Les codes d’échec commençant par `SAFETY.` indiquent que la tâche a été refusée par la modération de contenu. Celle-ci porte à la fois sur les entrées et sur les sorties.

Un code de la forme `SAFETY.INPUT.*` indique que l’une des entrées contenait du contenu jugé inacceptable. La forme `SAFETY.OUTPUT.*` indique que la modération de contenu a refusé la sortie de la tâche.

La fin du code indique la source probable du refus. `SAFETY.INPUT.TEXT`, par exemple, indique que le texte du prompt a été refusé. Si plusieurs entrées devaient l’être, vous recevez l’échec de la première testée.

Nous faisons de notre mieux pour garantir l’exactitude du troisième élément de ces codes, mais il peut ne pas correspondre exactement aux entrées. Vous pouvez par exemple recevoir un échec `SAFETY.INPUT.TEXT` pour une tâche sans argument `promptText`. Considérez ces codes comme des messages de diagnostic, sans les montrer aux utilisateurs.

> [!NOTE] Remarque
> Contrairement aux autres échecs, les crédits ne sont pas remboursés pour les échecs `SAFETY.INPUT.*`.

Vous ne devez pas relancer ces générations.

## Échecs `INTERNAL.BAD_OUTPUT` {#internal-bad-output-failures}

Les codes de la forme `INTERNAL.BAD_OUTPUT.*` correspondent à des générations refusées par nos systèmes internes pour des raisons de qualité ou d’erreur système.

L’échec le plus courant de cette catégorie est `INTERNAL.BAD_OUTPUT.01`. Ses causes fréquentes sont :

* Des logos, des filigranes ou du texte superposé dans les médias d’entrée
* Un prompt demandant explicitement de générer du texte
* Un prompt demandant de rédiger un prompt de génération au lieu de le fournir directement (par exemple « écris un prompt pour... »)

Vous pouvez relancer ces générations : elles peuvent aboutir si vous corrigez les prompts selon les erreurs courantes ci-dessus.

## `INPUT_PREPROCESSING.SAFETY.TEXT` {#input-preprocessing-safety-text}

Ce code indique que le texte du prompt a été refusé pour des raisons de modération de contenu.

Vous ne devez pas relancer ces générations.

## `INPUT_PREPROCESSING.INTERNAL` {#input-preprocessing-internal}

Ce code indique qu’un problème est survenu lors de la modération de contenu.

Vous pouvez relancer ces générations, mais en ajoutant un délai.

## `ASSET.INVALID` {#asset-invalid}

L’une des entrées fournies (image, vidéo, etc.) ne convient pas au type de tâche exécuté. Cela signale souvent un problème de dimensions, de durée ou d’autres propriétés du média.

Ne réessayez pas dans ce cas : ces erreurs signalent un problème dans vos entrées.

## `THIRD_PARTY.UNAVAILABLE` {#third-party-unavailable}

Lorsque vous lancez une génération avec un modèle tiers, il peut arriver que ce tiers ne fournisse pas de résultat pour cause d’indisponibilité (panne, délestage, etc.).

Ne réessayez pas immédiatement, car la génération a peu de chances d’aboutir. Vous pouvez patienter puis la relancer.

## `INTERNAL` ou une valeur `null` {#internal-or-a-null-value}

`INTERNAL`, ou une valeur indéfinie ou nulle, indique qu’un problème interne est survenu lors du traitement de la tâche.

Vous pouvez relancer ces générations, mais en ajoutant un délai.
