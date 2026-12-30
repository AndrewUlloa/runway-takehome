---
outdated: true
title: Kling 4.5
summary: Des vidéos avec du son, de 3 à 45 secondes, et des brouillons à petit prix.
type: model
makes: video
added: 2026-12-14
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `kling_4_5`
Prix: À partir de 0,066 $ par seconde
Durée: 3 à 45 secondes
Créé par: Kling
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Commencez ou terminez sur une image de votre choix, ou les deux.
- Faites un brouillon en 480p, puis finalisez en 1080p celui qui vous plaît.

Le son est toujours activé. Dans une autre langue que l’anglais, un prompt peut compter 22 000 caractères.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 52 000 caractères. Facultatif. |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Choisie pour vous | `auto_480p`, `auto_1080p` |

## Prix {#price}

| | |
| --- | --- |
| Brouillon en 480p | 6,6 crédits par seconde, soit 0,066 $. Vous payez au moins 20 crédits. |
| 1080p | 24,6 crédits par seconde, soit 0,246 $. Vous payez au moins 74 crédits. |
| Exemple | Une vidéo 1080p de cinq secondes utilise 123 crédits, soit 1,23 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling_4_5

### À partir d’une image {#from-an-image}

::sample image-to-video--kling_4_5

## Faire un brouillon, puis finaliser {#draft-then-finish}

Créez un brouillon à petit prix. S’il vous plaît, envoyez seulement l’ID de sa tâche. Vous avez 14 jours.

::sample kling-draft

::sample kling-finish-draft
