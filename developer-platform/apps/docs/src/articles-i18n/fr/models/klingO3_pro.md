---
title: Kling O3 Pro
summary: Vidéo 1080p à partir de texte, d’images ou de vidéos, avec images de référence, audio facultatif et prompts à plusieurs plans.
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
ID du modèle: `klingO3_pro`
Prix: 0,17 $ par seconde
Durée: 3 à 15 secondes
Créé par: Kling
```

::playground

- [Vidéo vers vidéo](/api/video-to-video)

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Oui. Aucune limite n’est publiée. |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1920:1080`, `1080:1920`, `1440:1440` |

## Prix {#price}

| | |
| --- | --- |
| 1080p | 17 crédits par seconde, soit 0,17 $ |
| Exemple | Une vidéo de cinq secondes utilise 85 crédits, soit 0,85 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--klingO3_pro

### À partir d’une image {#from-an-image}

::sample image-to-video--klingO3_pro

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--klingO3_pro
