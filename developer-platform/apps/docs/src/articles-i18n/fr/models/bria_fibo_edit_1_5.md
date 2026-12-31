---
title: FIBO Edit 1.5
summary: Édition de 1 à 4 images à partir d’instructions, entraînée uniquement sur des données sous licence.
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
ID du modèle: `bria_fibo_edit_1_5`
Prix: 0,05 $ par image
Créé par: Bria
```

::playground

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 10 000 caractères |
| Images de référence | Jusqu’à 4 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| Choisie pour vous | `auto` |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 5 crédits par image, soit 0,05 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Bria. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--bria_fibo_edit_1_5
