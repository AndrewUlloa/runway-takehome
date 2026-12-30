---
title: Seedance 2.5
summary: Vidéo cinématographique de 30 secondes maximum en 480p, 720p, 1080p et 4K, avec un large quota d’images, de vidéos et d’audios de référence.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedance2_5`
Prix: À partir de 0,20 $ par seconde
Durée: 4 à 30 secondes
Créé par: ByteDance
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Sortie 4K de Seedance 2.5 {#seedance-2-5-4k-output}

Choisissez la sortie 4K avec un `ratio` en pixels, en [texte vers vidéo](/api/text-to-video), [image vers vidéo](/api/image-to-video) ou [vidéo vers vidéo](/api/video-to-video) en mode `reference`. Utilisez `ratio`, et non un paramètre `resolution` séparé. Sans lui, la sortie reste en 720p (`1280:720`).

| Format d’image | 4K `ratio` |
| - | - |
| 21:9 | `3840:1646` |
| 16:9 | `3840:2160` |
| 4:3 | `3840:2880` |
| 1:1 | `3840:3840` |
| 3:4 | `2880:3840` |
| 9:16 | `2160:3840` |

Par exemple, envoyez ce corps à `POST /v1/text_to_video` :

::sample seedance-4k

La durée reste de 4 à 30 secondes, ou `auto`. Les modes `extend` et `edit` de vidéo vers vidéo n’acceptent pas de format et ne produisent pas de 4K. Les aperçus restent en 480p, et leur amélioration produit du 1080p, pas de la 4K. Consultez les [tarifs](/guides/pricing#video-generation-pricing), les [exigences d’entrée](/assets/inputs) et les [limites d’utilisation](/usage/tiers).

## Mode brouillon de Seedance 2.5 {#seedance-2-5-draft-mode}

Seedance 2.5 (`seedance2_5`) peut générer un aperçu 480p plus rapide, puis l’améliorer en 1080p. Vérifiez un prompt avec un aperçu, puis ne payez le tarif 1080p que pour la prise que vous gardez. Consultez les deux [tarifs](/guides/pricing).

### Générer un aperçu {#render-a-preview}

Réglez `draft` sur `true` dans une requête normale [texte vers vidéo](/api/text-to-video), [image vers vidéo](/api/image-to-video) ou [vidéo vers vidéo](/api/video-to-video). Le prompt, `ratio`, `duration` (`auto` compris), les références, `audio` et `seed` fonctionnent comme pour une génération complète.

L’aperçu est toujours un `.mp4` en 480p, facturé au tarif 480p. `outputFormat: "mov"` est refusé avec `draft: true`, et la prise améliorée en 1080p est aussi un `.mp4`. `ratio` choisit toujours le format : une valeur 720p, 1080p ou 4K est acceptée, et l’aperçu utilise le cadre 480p correspondant (16:9 et 9:16 donnent `854:480` et `480:854`).

::sample seedance-draft

Interrogez la tâche renvoyée jusqu’à ce que `status` soit `SUCCEEDED`. C’est l’ID de cette tâche que vous indiquez pour l’améliorer.

### Améliorer un aperçu en 1080p {#enhance-a-preview-to-1080p}

Une amélioration est toujours une requête [texte vers vidéo](/api/text-to-video), même si l’aperçu vient d’image vers vidéo ou de vidéo vers vidéo. N’envoyez que `model` et `draftTaskId`. La vidéo 1080p réutilise le prompt, les références, la durée, le seed et le réglage audio de l’aperçu. Si l’aperçu utilisait `duration: "auto"`, l’amélioration reprend la durée mesurée. Une requête d’amélioration qui contient aussi `promptText`, `ratio`, `duration`, `seed`, `audio`, des références ou `draft` est refusée.

::sample seedance-finish-draft

La tâche d’aperçu doit appartenir au même compte, avoir réussi et avoir été créée avec `draft: true`. Les aperçus peuvent être améliorés dans les 7 jours suivant leur création. Le résultat est en 1080p, au format de l’aperçu, facturé au tarif 1080p pour la durée de sortie et toute vidéo d’entrée. Le coût de l’aperçu ne change pas.

## Modes vidéo vers vidéo de Seedance 2.5 {#seedance-2-5-video-to-video-modes}

En [vidéo vers vidéo](/api/video-to-video), `mode` définit comment Seedance 2.5 utilise `promptVideo` :

| `mode` | Ce qu’il fait | Exigences |
| - | - | - |
| `reference` (par défaut) | Génère une nouvelle vidéo à partir de la vidéo d’entrée | Accepte `duration` et `ratio` |
| `extend` | Prolonge la vidéo d’entrée | Exige `promptText` ; n’accepte pas `ratio` |
| `edit` | Modifie directement la vidéo d’entrée | Exige `promptText` et `duration: "auto"` ; n’accepte pas `ratio` |

`extend` et `edit` gardent le format de la vidéo d’entrée. La sortie est en 1080p quand la vidéo d’entrée dépasse 720p, et en 720p sinon.

::sample seedance-edit

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 15 000 caractères. Facultatif. |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 30 |
| Vidéos de référence | Jusqu’à 10, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 10 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 20 crédits par seconde, soit 0,20 $ |
| 720p | 30 crédits par seconde, soit 0,30 $ |
| 1080p | 68 crédits par seconde, soit 0,68 $ |
| 4K | 110 crédits par seconde, soit 1,10 $ |
| Vidéo d’entrée | 10 ; 15 ; 34 ou 57 crédits de plus pour chacune de ses secondes, selon la taille |
| Minimum à payer | 80 crédits, soit 0,80 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--seedance2_5

### À partir d’une image {#from-an-image}

::sample image-to-video--seedance2_5

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--seedance2_5
