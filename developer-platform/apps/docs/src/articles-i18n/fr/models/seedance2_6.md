---
outdated: true
title: Seedance 2.6
summary: Des vidéos jusqu’à 30 secondes et en 4K, avec du son.
type: model
makes: video
added: 2026-12-18
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedance2_6`
Prix: À partir de 0,32 $ par seconde
Durée: 4 à 30 secondes
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.
- [Modifiez une vidéo ou prolongez-la](/guides/video#edit-a-video-you-have), avec `mode` réglé sur `edit` ou `extend`.

`edit` et `extend` gardent le format de votre vidéo : n’envoyez pas `ratio`. Les vidéos d’entrée doivent être au moins en 480p.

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
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 32 crédits par seconde, soit 0,32 $ |
| 1080p | 72 crédits par seconde, soit 0,72 $ |
| 4K | 117 crédits par seconde, soit 1,17 $ |
| Vidéo d’entrée | 16, 36 ou 61 crédits de plus pour chacune de ses secondes, selon la taille |
| Minimum à payer | 128 crédits, soit 1,28 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--seedance2_6

### À partir d’une image {#from-an-image}

::sample image-to-video--seedance2_6

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--seedance2_6
