---
title: Seedance 2.0
summary: Génération de vidéos cinématographiques avec un contrôle précis de la durée, du format et de l’audio.
type: model
makes: video
added: 2026-05-28
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedance2`
Prix: À partir de 0,14 $ par seconde
Durée: 4 à 15 secondes
Créé par: ByteDance
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 10 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 9 |
| Vidéos de référence | Jusqu’à 3, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 3 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `864:496`, `752:560`, `640:640`, `560:752`, `496:864` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840`, `2160:3840` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 14 crédits par seconde, soit 0,14 $ |
| 720p | 30 crédits par seconde, soit 0,30 $ |
| 1080p | 40 crédits par seconde, soit 0,40 $ |
| 4K | 150 crédits par seconde, soit 1,50 $ |
| Minimum à payer | 56 crédits, soit 0,56 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--seedance2

### À partir d’une image {#from-an-image}

::sample image-to-video--seedance2

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--seedance2
