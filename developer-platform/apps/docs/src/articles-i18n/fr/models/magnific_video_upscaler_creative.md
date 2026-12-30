---
outdated: true
title: Magnific Video Upscaler
summary: Agrandit une vidéo jusqu’en 4K et ajoute des détails.
type: model
makes: upscale
added: 2026-06-11
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Envoyer un fichier et en recevoir un meilleur
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `magnific_video_upscaler_creative`
Prix: À partir de 0,007 $ par image
Créé par: Magnific
```

::playground

## Ce qu’il fait {#what-it-does}

- [Convertit une vidéo](/guides/upscale-hdr).

La vidéo peut durer 30 secondes. Avec `fpsBoost`, le résultat peut avoir plus d’images, ce qui coûte plus cher.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Vidéo | Une seule |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `720p`, `1k`, `2k`, `4k` |

## Prix {#price}

| | |
| --- | --- |
| 720p et 1K | 0,007 $ par image |
| 2K | 0,009 $ par image |
| 4K | 0,012 $ par image |
| Exemple | Dix secondes à 30 images par seconde en 4K utilisent 360 crédits, soit 3,60 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Magnific. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample video-upscale--magnific_video_upscaler_creative
