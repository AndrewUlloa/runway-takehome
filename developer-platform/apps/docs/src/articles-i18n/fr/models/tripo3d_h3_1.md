---
outdated: true
title: Tripo H3.1
summary: Des objets 3D à partir d’un texte ou de 4 vues au maximum.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envoyer une requête et récupérer l’objet
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `tripo3d_h3_1`
Prix: À partir de 0,10 $ par objet
Créé par: Tripo
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers 3D](/guides/3d).
- [Images vers 3D](/guides/3d).

Les textures sont activées, sauf si vous réglez `texture` et `pbr` sur `false`. Avec plusieurs images, nommez chaque vue dans `type`.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 024 caractères |
| Images | Jusqu’à 4. Il en faut au moins une. |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Nombre de faces | 1 000 à 2 000 000 |
| Fichier | GLB |

## Prix {#price}

| | |
| --- | --- |
| À partir d’un texte | 10 crédits par objet, soit 0,10 $ |
| À partir d’images | 20 crédits par objet, soit 0,20 $ |
| Textures | 10 crédits de plus, ou 20 pour des textures détaillées |
| Forme détaillée | 20 crédits de plus |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Tripo. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-mesh--tripo3d_h3_1

### À partir d’images {#from-images}

::sample image-to-mesh--tripo3d_h3_1
