---
outdated: true
title: Trellis 2
summary: Transforme une image en objet 3D texturé.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envoyer une requête et récupérer l’objet
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `trellis_2`
Prix: À partir de 0,25 $ par objet
Créé par: Microsoft
```

::playground

## Ce qu’il fait {#what-it-does}

- [Images vers 3D](/guides/3d).

Le niveau de détail est `resolution`, qui vaut 1024 si vous ne le changez pas. L’image a 4 096 pixels au maximum de chaque côté.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Image | Une seule |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Résolution | `512`, `1024`, `1536` |
| Taille des textures | `1024`, `2048`, `4096` |
| Nombre de faces | 5 000 à 2 000 000 |
| Fichier | GLB |

## Prix {#price}

| | |
| --- | --- |
| Détail 512 | 25 crédits par objet, soit 0,25 $ |
| Détail 1024 | 30 crédits par objet, soit 0,30 $ |
| Détail 1536 | 35 crédits par objet, soit 0,35 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Microsoft. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample image-to-mesh--trellis_2

## Choisir le niveau de détail {#choose-the-detail}

::sample trellis-mesh
