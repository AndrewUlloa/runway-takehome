---
outdated: true
title: Gen-4.5
summary: Le modèle de Runway pour créer des vidéos de 2 à 10 secondes, à partir d’un texte ou d’une image.
type: model
makes: video
added: 2026-02-10
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /guides/professional-outputs: ProRes, suites d’images et HDR
---

```facts
ID du modèle: `gen4.5`
Prix: 0,12 $ par seconde
Durée: 2 à 10 secondes
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.
- [Des fichiers pour le montage](/guides/professional-outputs), dont ProRes, suites de PNG et HDR.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 000 caractères |
| Première et dernière image | Une image, comme première image |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| À partir d’un texte | `1280:720`, `720:1280` |
| À partir d’une image | `1280:720`, `720:1280`, `1104:832`, `960:960`, `832:1104`, `1584:672` |

## Prix {#price}

| | |
| --- | --- |
| MP4 | 12 crédits par seconde, soit 0,12 $ |
| ProRes ou PNG | 5 crédits de plus par seconde |
| 10 bits et HDR | 20 crédits de plus par seconde |
| Exemple | Un MP4 de cinq secondes utilise 60 crédits, soit 0,60 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--gen4.5

### À partir d’une image {#from-an-image}

::sample image-to-video--gen4.5
