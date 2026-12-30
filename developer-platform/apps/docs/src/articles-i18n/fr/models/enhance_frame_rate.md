---
outdated: true
title: Enhance Frame Rate
summary: Change le nombre d’images par seconde d’une vidéo.
type: model
makes: upscale
added: 2026-09-17
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Envoyer un fichier et en recevoir un meilleur
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `enhance_frame_rate`
Prix: 0,01 $ pour 2 secondes
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Convertit une vidéo](/guides/upscale-hdr).

La vidéo peut durer 5 minutes.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Vidéo | Une seule |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Images par seconde | `23_98`, `24`, `25`, `29_97`, `30`, `48`, `50`, `59_94`, `60`, `120` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle fréquence | 1 crédit pour 2 secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample video-upscale--enhance_frame_rate
