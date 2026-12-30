---
outdated: true
title: Nano Banana 3 Layers
summary: Sépare une image en calques transparents que vous pouvez modifier.
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `nano_banana_3_layers`
Prix: 0,24 $ par image
Créé par: Google
```

::playground

## Ce qu’il fait {#what-it-does}

- Sépare une image en [calques](/guides/image).

Sans prompt, le modèle choisit les calques. Sur la tâche terminée, `layers` indique la place de chacun.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 45 000 caractères. Facultatif. |
| Images | Une seule, obligatoire |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle image | 24 crédits, quel que soit le nombre de calques |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--nano_banana_3_layers
