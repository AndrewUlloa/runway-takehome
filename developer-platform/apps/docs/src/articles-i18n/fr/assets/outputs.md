---
outdated: true
title: Enregistrer vos résultats
summary: Les liens vers les fichiers terminés cessent de fonctionner après 24 à 48 heures. Téléchargez chaque fichier dès que la tâche réussit.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Savoir quand une tâche est terminée
  - /guides/professional-outputs: Obtenez du ProRes, des séquences d’images et du HDR
---

## Où se trouve le fichier {#where-the-file-is}

Quand une tâche réussit, `output` contient un ou plusieurs liens.

::sample finished-task

Chaque lien fonctionne seul, sans clé. C’est aussi pourquoi il ne faut pas le montrer à vos utilisateurs : il cesse de fonctionner et, d’ici là, toute personne qui l’a peut l’ouvrir.

## Enregistrer dans votre propre stockage {#save-it-to-your-own-storage}

1. Téléchargez chaque lien de `output` quand le statut passe à `SUCCEEDED`.
2. Stockez le fichier dans votre propre bucket, avec l’ID de la tâche dans son nom.
3. Servez votre copie à vos utilisateurs.

Si un lien a expiré, interrogez de nouveau la tâche avec son ID pour en obtenir un autre. Ne comptez pas là-dessus pour le stockage.

## Ce que vous obtenez {#what-you-get}

| | |
| --- | --- |
| Vidéo | Un MP4, sauf si vous demandez un [format professionnel](/guides/professional-outputs) |
| Image | Un lien par image. Les modèles à calques en renvoient un par calque. |
| Parole, musique et sons | Un fichier audio |
| 3D | Un fichier GLB |

## La 4K avec HappyWan Prime {#4k-from-happywan-prime}

[HappyWan Prime](/models/happywan_prime) renvoie un fichier HEVC 10 bits en 4K, pour la vidéo standard comme pour le HDR. Gardez le fichier d’origine, car une conversion peut perdre des données de couleur. Avec `auto_4k`, lisez la taille dans le fichier lui-même. Pour juger le HDR, utilisez un lecteur et un écran compatibles.

## Fichiers 3D {#3d-files}

[Trellis 2](/models/trellis_2) ajoute toujours des textures. [Tripo H3.1](/models/tripo3d_h3_1) et [Hunyuan 3D 3.1 Pro](/models/hunyuan_3d_3_1_pro) peuvent aussi renvoyer la forme seule. Il n’y a pas d’option OBJ ou FBX : convertissez le GLB si vous en avez besoin.
