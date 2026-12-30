---
title: Formats de sortie de l’API
summary: Découvrez les formats de sortie et les réponses de Runway Dev : comment traiter les vidéos, les images et les métadonnées issues de vos requêtes de génération par IA.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Savoir quand une tâche est terminée
  - /guides/professional-outputs: Obtenez du ProRes, des séquences d’images et du HDR
---

Une fois la tâche réussie, le point de terminaison `GET /v1/tasks/:id` renvoie une réponse de ce type :

::sample finished-task

Le membre `output` contient une ou plusieurs URL pointant vers le résultat de votre génération.

Attention : ces URL sont éphémères et expirent dans les 24 à 48 heures suivant l’accès à l’API. Téléchargez les données et enregistrez-les dans votre propre stockage. Comme ces URL expirent, ne les exposez pas directement dans votre produit.

## Vidéo 4K de HappyWan Prime {#happywan-prime-4k-video}

[HappyWan Prime en 4K](/models/happywan_prime#happywan-prime-4k-output) renvoie le MP4 HEVC (H.265) 10 bits d’origine, en SDR comme en HDR. Téléchargez le fichier depuis `output` pour conserver ses métadonnées de couleur. Aucune tâche de conversion n’est nécessaire. Le MOV n’est pas disponible en 4K.

La profondeur de couleur ne suffit pas à identifier le HDR. Vérifiez les métadonnées de couleur du fichier et utilisez un lecteur compatible HEVC et un écran HDR pour contrôler la sortie HDR. Un aperçu dans le navigateur peut ne pas restituer toute la plage. Avec `auto_4k`, lisez les dimensions dans le fichier renvoyé au lieu de supposer `3840:2160`.

## Maillages 3D {#3d-meshes}

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`) et Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) renvoient un maillage GLB dans le tableau `output` de la tâche réussie. Téléchargez le GLB dans votre propre stockage en suivant les consignes d’expiration ci-dessus.

Trellis génère des maillages texturés. Tripo et Hunyuan peuvent générer des maillages texturés ou une géométrie sans textures, selon les réglages de la requête. Ces points de terminaison ne proposent ni OBJ, ni FBX, ni choix d’`outputFormat`. Consultez [Génération de maillages 3D](/guides/models#3d-mesh-generation).
