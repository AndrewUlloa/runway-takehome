---
outdated: true
title: Ideogram 4.0
summary: Des images au texte bien lisible, en 2K.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `ideogram_4_0`
Prix: À partir de 0,04 $ par image
Créé par: Ideogram
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

La qualité est `medium` si vous ne la changez pas.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères |
| Images de référence | Une seule |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072` |
| Images par requête | 1 à 4 |

## Prix {#price}

| | |
| --- | --- |
| Qualité faible | 4 crédits par image, soit 0,04 $ |
| Moyenne | 7 crédits par image, soit 0,07 $ |
| Élevée | 11 crédits par image, soit 0,11 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Ideogram. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--ideogram_4_0
