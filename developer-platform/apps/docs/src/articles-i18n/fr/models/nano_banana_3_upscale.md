---
title: Nano Banana 3 Upscale
summary: Agrandit une image.
type: model
makes: upscale
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Envoyer un fichier et en recevoir un meilleur
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `nano_banana_3_upscale`
Prix: À partir de 0,06 $ par image
Créé par: Google
```

::playground

## Nano Banana 3 Upscale {#nano-banana-3-upscale}

Nano Banana 3 Upscale (`nano_banana_3_upscale`) agrandit une image avec `POST /v1/image_upscale`. `resolution` fixe la taille de sortie : `2k` (par défaut), `4k` ou `8k`. La sortie garde le format de l’entrée.

L’entrée doit être plus petite que la taille choisie. Une image compte comme 2K, 4K ou 8K dès que sa largeur multipliée par sa hauteur atteint 2048 × 2048, 4096 × 4096 ou 8192 × 8192 pixels. Demander une taille que l’image atteint déjà renvoie une erreur 400.

::sample nano-banana-upscale

Consultez les [tarifs](/guides/pricing#image-upscale-pricing).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Image | Une seule |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `2k`, `4k`, `8k` |

## Prix {#price}

| | |
| --- | --- |
| 2K | 6 crédits par image, soit 0,06 $ |
| 4K | 12 crédits par image, soit 0,12 $ |
| 8K | 35 crédits par image, soit 0,35 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample image-upscale--nano_banana_3_upscale
