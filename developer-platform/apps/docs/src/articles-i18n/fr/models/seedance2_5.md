---
outdated: true
title: Seedance 2.5
summary: Des vidéos jusqu’à 30 secondes et en 4K, avec de nombreuses références.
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

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.
- [Essayez d’abord un brouillon à petit prix](/guides/video#try-it-cheaply-first), puis finalisez-le en 1080p.
- [Modifiez une vidéo ou prolongez-la](/guides/video#edit-a-video-you-have), avec `mode` réglé sur `edit` ou `extend`.

`edit` et `extend` gardent le format de votre vidéo : n’envoyez pas `ratio`. Pour `edit`, réglez `duration` sur `auto`. Les vidéos d’entrée doivent être au moins en 480p.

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

## Créer une vidéo en 4K {#make-a-4k-video}

Choisissez la 4K avec `ratio`.

::sample seedance-4k

## Faire un brouillon, puis finaliser {#draft-then-finish}

Un brouillon est toujours en 480p. Envoyez seulement l’ID de sa tâche dans les 7 jours pour le finaliser en 1080p. Vous payez les deux.

::sample seedance-draft

::sample seedance-finish-draft
