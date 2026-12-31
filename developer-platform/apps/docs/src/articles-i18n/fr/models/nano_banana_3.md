---
title: Nano Banana 3
summary: Génération et édition d’images avec réflexion réglable et 14 références maximum, de 1K à 8K.
type: model
makes: image
added: 2026-12-08
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `nano_banana_3`
Prix: À partir de 0,04 $ par image
Créé par: Google
```

::playground

## Édition par masque, arrière-plans et designs SVG de Nano Banana 3 {#nano-banana-3-mask-edits-backgrounds-and-svg-designs}

Nano Banana 3 (`nano_banana_3`) renvoie des images PNG. Avec `POST /v1/text_to_image`, il accepte aussi :

- **`maskUri`** pour éditer une partie d’une image. Envoyez une seule image de référence et un masque de la même taille : les zones blanches (ou peintes, sur un masque transparent) sont éditées et les zones noires sont conservées. Le masque doit contenir les deux. N’indiquez pas `ratio` : une édition par masque garde la forme de l’image et produit du 1K.
- **`background`** : `transparent` renvoie un PNG avec canal alpha et `opaque` un fond uni. Omettez-le pour laisser le modèle décider.
- **`outputFormat: "svg"`** pour un design modifiable. Le texte et les formes sont des éléments SVG et les parties illustrées sont des images intégrées : vous pouvez donc modifier le design dans un éditeur vectoriel. Une requête produit un seul design, avec un `ratio` 1K ou 2K, choisit son propre fond et ne peut pas être associée à `maskUri`.

::sample nano-banana-mask

::sample nano-banana-svg

Consultez les [tarifs](/guides/pricing#image-generation-pricing).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 45 000 caractères |
| Images de référence | Jusqu’à 14 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `832:1248`, `1248:832`, `864:1152`, `1152:864`, `895:1120`, `1120:895`, `756:1344`, `1344:756`, `1493:640`, `512:2048`, `2048:512`, `352:2816`, `2816:352` |
| 2K | `2048:2048`, `1664:2496`, `2496:1664`, `1752:2336`, `2336:1752`, `1817:2272`, `2272:1817`, `1530:2720`, `2720:1530`, `3061:1312`, `1024:4096`, `4096:1024`, `704:5632`, `5632:704` |
| 4K | `4096:4096`, `3328:4992`, `4992:3328`, `3504:4672`, `4672:3504`, `3634:4544`, `4544:3634`, `3060:5440`, `5440:3060`, `6122:2624`, `2048:8192`, `8192:2048`, `1408:11264`, `11264:1408` |
| 8K | `8192:8192`, `6656:9984`, `9984:6656`, `7008:9344`, `9344:7008`, `7268:9088`, `9088:7268`, `6120:10880`, `10880:6120`, `12244:5248`, `4096:16384`, `16384:4096`, `2816:22528`, `22528:2816` |
| Images par requête | De 1 à 4 |
| Fichiers | PNG, SVG |

## Prix {#price}

| | |
| --- | --- |
| 1K | 4 crédits par image, soit 0,04 $ |
| 2K | 6 crédits par image, soit 0,06 $ |
| 4K | 12 crédits par image, soit 0,12 $ |
| 8K | 35 crédits par image, soit 0,35 $ |
| Modifier avec un masque | 4 crédits par image, soit 0,04 $ |
| Design SVG | 24 crédits par design |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--nano_banana_3
