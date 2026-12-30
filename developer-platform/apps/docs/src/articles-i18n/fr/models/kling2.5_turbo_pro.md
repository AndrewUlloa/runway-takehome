---
outdated: true
title: Kling 2.5 Turbo Pro
summary: Des vidéos de 5 ou 10 secondes, à partir d’un texte ou d’une image.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `kling2.5_turbo_pro`
Prix: 0,12 $ par seconde
Durée: 5 ou 10 secondes
Créé par: Kling
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1920:1080`, `1440:1440`, `1080:1920`, `1280:720`, `720:720`, `720:1280` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 12 crédits par seconde, soit 0,12 $ |
| Exemple | Une vidéo de cinq secondes utilise 60 crédits, soit 0,60 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling2.5_turbo_pro

### À partir d’une image {#from-an-image}

::sample image-to-video--kling2.5_turbo_pro
