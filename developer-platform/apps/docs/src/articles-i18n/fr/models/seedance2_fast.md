---
outdated: true
title: Seedance 2.0 Fast
summary: Seedance 2.0 pour des vidéos plus rapides, en 480p et en 720p.
type: model
makes: video
added: 2026-06-05
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedance2_fast`
Prix: À partir de 0,11 $ par seconde
Durée: 4 à 15 secondes
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Réglez `bitrate` sur `high` pour garder plus de détails dans un fichier plus lourd. Le prix ne change pas.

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

## Prix {#price}

| | |
| --- | --- |
| 480p | 11 crédits par seconde, soit 0,11 $ |
| 720p | 24 crédits par seconde, soit 0,24 $ |
| Minimum à payer | 44 crédits, soit 0,44 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--seedance2_fast

### À partir d’une image {#from-an-image}

::sample image-to-video--seedance2_fast

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--seedance2_fast
