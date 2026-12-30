---
title: Kling 4.0
summary: Vidéo 720p ou 1080p de 3 à 30 secondes à partir de texte, d’images de début ou de fin, de références image ou vidéo, ou édition d’une vidéo source.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `kling_4`
Prix: À partir de 0,157 $ par seconde
Durée: 3 à 30 secondes
Créé par: Kling
```

::playground

- [Vidéo vers vidéo](/api/video-to-video)

## Prompts à plusieurs plans de Kling 4.0 {#kling-4-0-multi-shot-prompts}

Pour générer plusieurs plans dans une même vidéo Kling 4.0, décrivez dans `promptText` l’ordre des plans, leurs plages de temps et les transitions. Réglez `duration` sur la durée totale du clip, que les plages doivent couvrir.

Par exemple, cette requête [texte vers vidéo](/api/text-to-video) demande une vidéo de 8 secondes avec des coupes à 2 et 6 secondes :

::sample multi-shot-prompt

Les durées des plans sont des instructions pour le modèle, pas des points de montage à l’image près. Vérifiez le clip généré quand le rythme doit être précis. Vous trouverez d’autres exemples dans le [guide de prompts de Kling](https://kling.ai/quickstart/kling-4-model-user-guide).

Pour l’essayer dans le [playground](/playground), choisissez Kling 4.0 en texte vers vidéo, collez la liste des plans dans le champ du prompt et réglez la durée sur 8 secondes.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 26 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 10 |
| Vidéos de référence | Jusqu’à 5, y compris celle que vous modifiez |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| Choisie pour vous | `auto_720p`, `auto_1080p`, `auto_4k` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 15,7 crédits par seconde, soit 0,157 $ |
| 1080p | 23,5 crédits par seconde, soit 0,235 $ |
| 720p avec une vidéo d’entrée | 9,4 crédits par seconde, plus 9,4 par seconde d’entrée ou de sortie, selon la plus longue |
| 1080p avec une vidéo d’entrée | 14,1 crédits par seconde, plus 14,1 par seconde d’entrée ou de sortie, selon la plus longue |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling_4

### À partir d’une image {#from-an-image}

::sample image-to-video--kling_4

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--kling_4
