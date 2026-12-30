---
title: Animer une image
summary: Envoyez une image fixe et décrivez le mouvement. Vous recevez un clip de quelques secondes.
type: guide
updated: 2026-12-30
related:
  - /guides/choose-a-model: Comparer la durée, le prix et les entrées
  - /assets/inputs: Les formats et tailles d’image acceptés
  - /errors/task-failures: Que faire quand un clip échoue
---

## Ce qu’il vous faut {#what-you-need}

- Une clé dans `RUNWAYML_API_SECRET`. Si vous n’en avez pas, [créez votre compte](/guides/setup).
- Une image JPEG, PNG ou WebP, à une adresse HTTPS publique ou sous forme de [fichier importé](/assets/uploads).

## Fournir l’image {#provide-the-image}

L’image devient la première image du clip. Choisissez-en une dont les proportions sont proches de celles de votre vidéo, car l’API recadre à partir du centre quand elles diffèrent. Évitez les logos, les filigranes et le texte sur l’image.

## Envoyer la requête {#send-the-request}

Décrivez ce qui bouge, pas ce que montre l’image. Cet exemple utilise un petit modèle rapide.

::sample quickstart-video

::sample image-to-video

::playground

## Récupérer le clip {#get-the-clip}

L’API répond avec l’ID d’une tâche. Quand la [tâche](/guides/task-lifecycle) réussit, son `output` contient un lien vers la vidéo.

::result

> [!INFO] Les liens de sortie expirent
> Les liens cessent de fonctionner après 24 à 48 heures. [Enregistrez le fichier](/assets/outputs) dans votre propre stockage.

## Guider la vidéo avec des références {#guide-the-video-with-references}

Certains modèles acceptent des images, des clips et du son comme références. Vous nommez chacune dans le prompt avec un `@`, comme `@hero` ou `@Video1`. Cette requête utilise [PixVerse V7](/models/pixverse_v7).

::sample reference-everything

## Décrire plusieurs plans dans un même prompt {#write-several-shots-in-one-prompt}

Listez chaque plan avec ses temps et dites ce qui reste identique. Cette requête utilise [Kling 4.0](/models/kling_4).

::sample multi-shot-prompt

## Essayer d’abord à moindre coût {#try-it-cheaply-first}

[Seedance 2.5](/models/seedance2_5) et [Kling 4.5](/models/kling_4_5) peuvent créer un petit brouillon moins cher. Quand l’un vous plaît, finalisez-le en 1080p avec l’ID de sa tâche.

::sample seedance-draft

::sample seedance-finish-draft

Vous payez le brouillon et la vidéo finale. Finalisez un brouillon Seedance dans les 7 jours, ou un brouillon Kling dans les 14 jours.

## Modifier une vidéo que vous avez {#edit-a-video-you-have}

[Aleph 2.0](/models/aleph2) modifie un clip à partir d’un prompt. Il garde la durée et la taille d’origine, jusqu’en 1080p. Le clip peut durer de 2 à 30 secondes, à 30 images par seconde au plus.

::sample video-to-video

[Seedance 2.5](/models/seedance2_5) peut aussi modifier un clip, ou le prolonger à partir de sa dernière image. Réglez `mode` sur `edit` ou `extend`.

::sample seedance-edit

## Animer un personnage avec votre propre jeu {#move-a-character-with-your-own-acting}

[Act-Two](/models/act_two) copie sur votre personnage les mouvements d’une personne filmée.

::sample character-performance

## En cas d’échec {#if-it-fails}

Lisez `failureCode` sur la tâche. `ASSET.INVALID` signifie que l’image ne convient pas au modèle. Un code qui commence par `SAFETY` signifie que le prompt ou l’image a été bloqué. Pour les autres, consultez [Corriger une tâche en échec](/errors/task-failures).

Dans le terminal, la commande l’affiche après `Code:`.

Si aucune tâche ne démarre et que vous recevez un `402`, votre organisation n’a plus de crédits. [Ajoutez des crédits](/console/billing), puis renvoyez la requête. Ce statut est [proposé](/errors/errors#when-credits-run-out).
