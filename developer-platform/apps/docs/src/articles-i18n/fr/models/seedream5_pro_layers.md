---
outdated: true
title: Seedream 5 Pro Layers
summary: Sépare une image en un fond et 16 calques au maximum.
type: model
makes: image
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedream5_pro_layers`
Prix: À partir de 0,03 $ par image
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- Sépare une image en [calques](/guides/image).

Le fond compte comme un calque. Runway réserve des crédits pour 17 calques et vous rend ceux que vous n’utilisez pas.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères. Facultatif. |
| Images | Une seule, obligatoire |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `auto`, `1k`, `1.5k`, `2k` |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| 1K et 1,5K | 3 crédits par calque |
| 2K et automatique | 5 crédits par calque |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--seedream5_pro_layers
