---
outdated: true
title: Tripo H3.5
summary: Des objets 3D aux textures plus fines, à partir d’un texte ou de 4 vues au maximum.
type: model
makes: 3d
added: 2026-12-21
updated: 2026-12-30
related:
  - /guides/3d: Envoyer une requête et récupérer l’objet
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `tripo3d_h3_5`
Prix: À partir de 0,30 $ par objet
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
| Nombre de faces | 1 000 à 5 000 000 |
| Fichier | GLB |

## Prix {#price}

| | |
| --- | --- |
| Sans textures | 30 crédits par objet, soit 0,30 $ |
| Textures standard | 40 crédits par objet, soit 0,40 $ |
| Textures détaillées | 50 crédits par objet, soit 0,50 $ |
| Textures extrêmes | 60 crédits par objet, soit 0,60 $ |
| Forme détaillée | 15 crédits de plus |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Tripo. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-mesh--tripo3d_h3_5

### À partir d’images {#from-images}

::sample image-to-mesh--tripo3d_h3_5
