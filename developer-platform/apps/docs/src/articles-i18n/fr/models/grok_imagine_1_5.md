---
outdated: true
title: Grok Imagine Video 1.5
summary: Des vidéos avec du son, de 1 à 15 secondes.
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
ID du modèle: `grok_imagine_1_5`
Prix: À partir de 0,10 $ par seconde
Durée: 1 à 15 secondes
Créé par: xAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.

Dans le prompt, nommez les images `[Image 1]`. Le son doit accompagner au moins une image et, avec des images, la taille maximale est 720p.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une image, comme première image |
| Images de référence | Jusqu’à 7 |
| Audio de référence | Jusqu’à 3 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `480p`, `720p`, `1080p` |
| Formats | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 10 crédits par seconde, soit 0,10 $ |
| 720p | 16 crédits par seconde, soit 0,16 $ |
| 1080p | 29 crédits par seconde, soit 0,29 $ |
| Chaque image ou son | 1 crédit |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | xAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--grok_imagine_1_5

### À partir d’une image {#from-an-image}

::sample image-to-video--grok_imagine_1_5
