---
title: Modèles d’IA disponibles
summary: Découvrez les modèles d’IA disponibles dans Runway Dev : Gen-4.5 et les modèles d’autres laboratoires de premier plan pour créer des vidéos et des images dans vos applications.
type: reference
updated: 2026-12-30
related:
  - /guides/choose-a-model: Partir de ce que vous voulez créer
  - /guides/pricing: Tous les prix au même endroit
  - /model-routers: Laisser Runway choisir pour chaque requête
---

L’API prend en charge les modèles ci-dessous. Consultez les [tarifs](/guides/pricing) pour le coût de chaque modèle. [Créez un compte](/sign-up) pour commencer avec Runway Dev.

Le HDR, les formats de pipeline et l’agrandissement d’une vidéo existante sont traités dans [Sorties professionnelles](/guides/professional-outputs).

> [!NOTE] Vous préférez ne pas choisir vous-même le modèle ?
> Utilisez un [Model Router](/model-routers) pour diriger automatiquement chaque requête vers le meilleur modèle disponible selon vos préférences de coût, de latence ou de qualité. Sans frais supplémentaires.

::models

## Génération de maillages 3D {#3d-mesh-generation}

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`), Tripo H3.5 (`tripo3d_h3_5`) et Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) génèrent des maillages GLB. Envoyez une requête, interrogez `GET /v1/tasks/:id` jusqu’à sa réussite, puis téléchargez le maillage depuis `output`. Consultez les [exigences des entrées 3D](/assets/inputs#3d-mesh-inputs), la [gestion des sorties](/assets/outputs#3d-meshes) et les [tarifs](/guides/pricing#3d-generation-pricing).

| Modèle | Texte vers maillage | Image vers maillage |
| - | - | - |
| Trellis 2 | Non pris en charge | Un `imageUri` |
| Tripo H3.1 | `promptText`, jusqu’à 1 024 caractères | 1–4 `referenceImages` |
| Tripo H3.5 | `promptText`, jusqu’à 1 024 caractères | 1–4 `referenceImages` |
| Hunyuan 3D 3.1 Pro | `promptText`, jusqu’à 1 024 caractères | 1–8 `referenceImages` |

Utilisez `POST /v1/text_to_mesh` pour du texte ou `POST /v1/image_to_mesh` pour des images. Ne combinez pas un prompt textuel avec des images de référence.

Par exemple, envoyez ce corps à `POST /v1/image_to_mesh` pour Trellis 2 :

::sample trellis-mesh

Trellis 2 accepte 512, 1024 (par défaut) ou 1536 pour `resolution`, et 1024, 2048 (par défaut) ou 4096 pour `textureSize`. Ces valeurs contrôlent la géométrie et les textures, et non les dimensions d’une image de sortie. `decimationTarget` va de 5 000 à 2 000 000 (500 000 par défaut), et `remesh` vaut `true` par défaut.

Pour Tripo ou Hunyuan, utilisez plutôt `referenceImages` :

::sample mesh-from-two-views

Tripo H3.1 prend en charge les textures et les matériaux PBR facultatifs (activés par défaut), une qualité de texture et de géométrie `standard` ou `detailed` (`standard` par défaut pour les deux), et un `faceLimit` facultatif de 1 000 à 1 500 000 pour la géométrie standard, ou à 2 000 000 pour la géométrie détaillée. Pour générer une géométrie sans textures, définissez `texture` et `pbr` sur `false`.

Tripo H3.5 prend en charge les mêmes options, avec trois différences. `textureQuality` accepte aussi `extreme`. `faceLimit` va jusqu’à 2 000 000 pour la géométrie standard ou 5 000 000 pour la géométrie détaillée. `upscale` (`false` par défaut) agrandit avant la génération les images de référence, ou l’image intermédiaire générée à partir d’un prompt textuel. Les deux versions acceptent `autoSize` et, pour l’image vers maillage, `textureAlignment` (`original_image` ou `geometry`) et `orientation` (`default` ou `align_image`).

Hunyuan prend en charge `generateType: "Normal"` (avec textures, par défaut) ou `"Geometry"` (sans textures). `enablePbr` vaut `false` par défaut et exige `Normal`. `faceCount` va de 40 000 à 1 500 000 (500 000 par défaut).
