---
outdated: true
title: FIBO 1.5
summary: Des images d’un modèle entraîné uniquement sur des œuvres sous licence.
type: model
makes: image
added: 2026-10-08
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `bria_fibo_1_5`
Prix: À partir de 0,05 $ par image
Créé par: Bria
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 10 000 caractères |
| Images de référence | Une seule |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| 1,5K | `1536:2048`, `2048:1536`, `1536:1920`, `1920:1536`, `1152:2048`, `2048:1152` |
| 2K | `2048:2048`, `1536:2304`, `2304:1536` |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| 1 mégapixel | 5 crédits par image, soit 0,05 $ |
| 4 mégapixels | 10 crédits par image, soit 0,10 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Bria. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--bria_fibo_1_5
