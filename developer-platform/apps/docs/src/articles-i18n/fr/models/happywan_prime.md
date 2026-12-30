---
outdated: true
title: HappyWan Prime
summary: Un HappyWan plus rapide, qui crée aussi en 4K et en HDR.
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `happywan_prime`
Prix: À partir de 0,068 $ par seconde
Durée: 2 à 45 secondes
Créé par: Alibaba
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.
- Modifiez une vidéo ou prolongez-la, avec `mode` réglé sur `edit` ou `extend`.
- Du 4K en HDR, avec `dynamicRange` réglé sur `hdr`.

Pour `edit` et `extend`, utilisez un `ratio` automatique. `edit` suit la durée de votre vidéo : n’envoyez donc pas `duration`.

`3840:2160` et `4096:2160` fonctionnent avec du texte et des références, mais pas avec une première ou une dernière image. `auto_4k` fonctionne avec tout.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 25 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 50 |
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
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| Choisie pour vous | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 6,8 crédits par seconde, soit 0,068 $ |
| 720p | 14 crédits par seconde, soit 0,14 $ |
| 1080p | 28 crédits par seconde, soit 0,28 $ |
| 4K | 51 crédits par seconde, soit 0,51 $ |
| 4K HDR | 59 crédits par seconde, soit 0,59 $ |
| Vidéo d’entrée | 4,08 ; 8,4 ; 16,8 ou 31 crédits de plus pour chacune de ses secondes, selon la taille |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Alibaba. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--happywan_prime

### À partir d’une image {#from-an-image}

::sample image-to-video--happywan_prime

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--happywan_prime

## Créer une vidéo HDR en 4K {#make-a-4k-hdr-video}

Le HDR fonctionne seulement en 4K.

::sample happywan-hdr

## Suivre le style d’une image {#follow-the-style-of-an-image}

Sans `position`, l’image guide le style au lieu de fixer une image de la vidéo.

::sample happywan-image

## Modifier une vidéo en 4K {#edit-a-video-in-4k}

::sample happywan-edit
