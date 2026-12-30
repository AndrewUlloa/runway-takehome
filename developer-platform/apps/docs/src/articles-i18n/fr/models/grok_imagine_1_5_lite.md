---
outdated: true
title: Grok Imagine Video 1.5 Lite
summary: Des vidéos rapides et à petit prix, de 1 à 15 secondes.
type: model
makes: video
added: 2026-10-01
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `grok_imagine_1_5_lite`
Prix: À partir de 0,02 $ par seconde
Durée: 1 à 15 secondes
Créé par: xAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.

Le 1080p est créé en 720p, puis agrandi.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une image, comme première image |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `848:480`, `480:848`, `480:480`, `640:480`, `480:640`, `720:480`, `480:720` |
| 720p | `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1088:720`, `720:1088` |
| 1080p | `1904:1072`, `1072:1904`, `1424:1424`, `1648:1232`, `1232:1648`, `1744:1152`, `1152:1744` |
| Choisie pour vous | `auto_480p`, `auto_720p`, `auto_1080p` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 2 crédits par seconde, soit 0,02 $ |
| 720p | 3 crédits par seconde, soit 0,03 $ |
| 1080p | 14 crédits par seconde, soit 0,14 $ |
| Première image | 1 crédit |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | xAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--grok_imagine_1_5_lite

### À partir d’une image {#from-an-image}

::sample image-to-video--grok_imagine_1_5_lite
