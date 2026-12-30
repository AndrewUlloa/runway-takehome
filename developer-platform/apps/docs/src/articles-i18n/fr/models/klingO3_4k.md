---
title: Kling O3 4K
summary: Vidéo 4K à partir de texte, d’images ou de vidéos, avec images de référence, audio facultatif et prompts à plusieurs plans.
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
ID du modèle: `klingO3_4k`
Prix: 0,43 $ par seconde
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

::sample text-to-video--klingO3_4k

### À partir d’une image {#from-an-image}

::sample image-to-video--klingO3_4k

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--klingO3_4k
