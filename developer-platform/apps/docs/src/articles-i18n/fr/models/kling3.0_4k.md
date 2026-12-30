---
outdated: true
title: Kling 3.0 4K
summary: Des vidéos 4K de 3 à 15 secondes, à partir d’un texte ou d’une image.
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
ID du modèle: `kling3.0_4k`
Prix: 0,43 $ par seconde
Durée: 3 à 15 secondes
Créé par: Kling
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.

Le prix est le même avec ou sans son.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères. Facultatif. |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `3840:2160`, `2160:3840`, `2880:2880` |

## Prix {#price}

| | |
| --- | --- |
| 4K | 43 crédits par seconde, soit 0,43 $ |
| Exemple | Une vidéo de cinq secondes utilise 215 crédits, soit 2,15 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling3.0_4k

### À partir d’une image {#from-an-image}

::sample image-to-video--kling3.0_4k
