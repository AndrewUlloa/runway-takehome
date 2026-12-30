---
title: Gen-4 Image Turbo
summary: Le modèle d’image le plus rapide et le plus économique de Runway.
type: model
makes: image
added: 2025-08-19
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gen4_image_turbo`
Prix: 0,02 $ par image
Créé par: Runway
```

::playground

- [Guide](https://help.runwayml.com/hc/en-us/articles/40042718905875-Gen-4-Image-References-Guide)

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 000 caractères |
| Images de référence | Jusqu’à 3. Il en faut au moins une. |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 2 crédits par image, soit 0,02 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--gen4_image_turbo
