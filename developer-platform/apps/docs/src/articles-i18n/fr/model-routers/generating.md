---
outdated: true
title: Générer avec un routeur
summary: Envoyez l’ID de votre routeur et ce que vous voulez. La réponse indique le modèle utilisé et son coût.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: Modifier ce que le routeur peut choisir
  - /guides/task-lifecycle: Attendre le résultat
  - /errors/troubleshooting: Corriger une requête qui échoue
---

## Avant de commencer {#before-you-start}

Il vous faut un [routeur](/model-routers/configuration). Ces exemples utilisent l’ID de configuration `preview-fast`, remplacez-le par le vôtre.

Envoyez le format avec `aspectRatio`, par exemple `16:9`. Les tailles que les modèles utilisent dans `ratio`, comme `1280:720`, ne fonctionnent pas ici.

## Créer une vidéo {#make-a-video}

Réglez `role` sur `first` pour commencer la vidéo avec votre image.

::sample router-video

## Créer une image {#make-an-image}

Vous pouvez demander jusqu’à dix images avec `outputCount`, et ajouter jusqu’à 16 images de référence.

::sample router-image

## Créer de l’audio {#make-audio}

::sample router-audio

`type` indique ce que `promptText` signifie :

| | |
| --- | --- |
| `speech` | Un texte à lire à voix haute. `voice` choisit qui le lit. |
| `audio` | Un son à créer, de 0,5 à 30 secondes. Vous pouvez ajouter `referenceAudios`, ou le mettre en boucle avec `loop`. |
| `music` | Une chanson ou un instrumental, de 3 à 600 secondes |

## Voir ce qu’il a choisi {#see-what-it-picked}

La réponse indique le modèle, le routeur, son objectif et le coût en crédits. Vous payez le [prix normal](/guides/pricing) de ce modèle.

## Tester gratuitement {#test-it-for-free}

Ajoutez `dryRun` : rien n’est créé ni facturé. Vous recevez le modèle qu’il choisirait et une estimation du coût. Si la vraie requête devait échouer, celle-ci échoue de la même façon.

::sample router-dry-run

Les SDK n’ont pas encore de réglage pour cela, les exemples ajoutent donc le champ eux-mêmes. Un essai à blanc compte aussi dans vos [limites](/guides/limits).

## Laisser un agent choisir {#let-an-agent-choose}

Un script ou un agent peut ajuster un routeur tout seul :

1. Créez ou modifiez un routeur avec `/v1/routers`.
2. Faites un essai à blanc avec l’entrée exacte que vous comptez envoyer.
3. Lisez `model`, `estimatedCost` et `resolvedSettings` sous `routing`.
4. Modifiez les réglages et recommencez, ou envoyez la vraie requête.

## Aucun modèle éligible {#no-eligible-model}

Aucun modèle ne convient à la fois au routeur et à la requête. L’erreur nomme la règle qui a tout écarté. Vous pouvez :

- Autorisez plus de modèles.
- Augmenter la limite de prix pour ce type de résultat.
- Demander moins, par exemple une vidéo plus courte ou un format plus courant.
