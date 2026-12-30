---
outdated: true
title: Ideogram Vector
summary: Des dessins SVG à partir d’un texte ou d’une image.
type: model
makes: image
added: 2026-10-28
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `ideogram_vector`
Prix: À partir de 0,11 $ par SVG
Créé par: Ideogram
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.
- Transforme une image en SVG.

Chaque requête crée un seul SVG.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 9 500 caractères |
| Images de référence | Jusqu’à 5 |
| Image | Une seule |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Choisie pour vous | `auto` |

## Prix {#price}

| | |
| --- | --- |
| Qualité faible | 14 crédits |
| Moyenne | 17 crédits |
| Élevée | 22 crédits, ou 35 avec des références |
| À partir d’une image | 11 crédits |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Ideogram. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### Avec un prompt {#with-a-prompt}

::sample text-to-image--ideogram_vector

### À partir d’une image {#from-an-image}

::sample image-to-vector
