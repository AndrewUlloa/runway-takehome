---
title: Créer une image
summary: Envoyez un prompt et une taille à text_to_image. Ajoutez des images de référence pour les modifier ou les combiner.
type: guide
updated: 2026-12-30
related:
  - /guides/video: Transformer l’image en clip
  - /guides/pricing: Le prix de chaque image
  - /errors/task-failures: Que faire quand une image échoue
---

## Envoyer un prompt {#send-a-prompt}

`POST /v1/text_to_image` prend un modèle, un prompt et un `ratio`, c’est-à-dire la taille en pixels. C’est l’une des façons les moins chères de commencer.

::sample quickstart-image

Chaque modèle a sa propre liste de tailles. Certains acceptent aussi `auto`, qui laisse le modèle choisir.

::playground

## Obtenir plus de détails {#get-more-detail}

Certains modèles offrent plus de réglages, comme l’effort à consacrer à une image.

::sample text-to-image

## Utiliser des images de référence {#use-reference-images}

Ajoutez des photos d’une personne, d’un produit ou d’un style dans `referenceImages`. Donnez à chacune un `tag` et utilisez-le dans le prompt avec un `@`. Consultez [Créer une image à partir de références](/guides/using-the-api#make-an-image-from-references).

Tous les modèles ne lisent pas les tags. GPT Image 2.6, Seedream 5.5, Krea Image 3 et MiniMax H3 Image se fient plutôt à l’ordre des images.

## Modifier une partie d’une image {#edit-one-part-of-an-image}

[Nano Banana 3](/models/nano_banana_3) accepte un masque de la même taille que votre image. Les zones blanches changent et les zones noires restent.

::sample nano-banana-mask

## Séparer une image en calques {#split-an-image-into-layers}

Un modèle à calques sépare une image en un fond et des fichiers PNG transparents. Vous pouvez ensuite déplacer ou remplacer chaque partie.

::sample seedream-layers

::sample seedream-pro-layers

::sample nano-banana-layers

`output` contient les fichiers. `layers` dit ce qu’est chacun et où il se place. Les modèles Seedream facturent chaque image renvoyée.

## Créer un design modifiable {#make-a-design-you-can-edit}

[Nano Banana 3](/models/nano_banana_3) peut renvoyer un SVG, avec du vrai texte et de vraies formes.

::sample nano-banana-svg

[Ideogram Vector](/models/ideogram_vector) transforme une image existante en SVG.

::sample image-to-vector

## En cas d’échec {#if-it-fails}

Lisez `failureCode` sur la tâche, puis cherchez-le dans [Corriger une tâche en échec](/errors/task-failures).
