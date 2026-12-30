---
title: Kling 4.5
summary: Vidéo 1080p de 3 à 45 secondes avec audio natif, à partir d’un texte ou d’une première et d’une dernière images, avec aperçus en 480p et amélioration en 1080p.
type: model
makes: video
added: 2026-12-14
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `kling_4_5`
Prix: À partir de 0,066 $ par seconde
Durée: 3 à 45 secondes
Créé par: Kling
```

::playground

## Mode brouillon de Kling 4.5 {#kling-4-5-draft-mode}

Kling 4.5 (`kling_4_5`) génère de 3 à 45 secondes de vidéo (5 par défaut), ou `duration: "auto"` pour que le modèle déduise la durée du prompt (30 secondes par défaut), avec audio natif, en [texte vers vidéo](/api/text-to-video) et en [image vers vidéo](/api/image-to-video). La conversion de vidéo en vidéo n’est pas prise en charge. L’audio natif est toujours activé.

Les prompts acceptent jusqu’à 52 000 caractères anglais ou 22 000 caractères d’autres langues. Les prompts mixtes partagent ce quota.

En texte vers vidéo, `ratio` choisit l’une des 12 tailles en pixels en 480p et 1080p (`1920:1080` par défaut), ou `auto_480p` ou `auto_1080p` pour que le modèle déduise le format du prompt (16:9 par défaut) :

| Format d’image | `ratio` en 480p (brouillon) | 1080p `ratio` |
| - | - | - |
| 21:9 | `992:432` | `2206:946` |
| 16:9 | `854:480` | `1920:1080` |
| 4:3 | `752:560` | `1664:1248` |
| 1:1 | `640:640` | `1440:1440` |
| 3:4 | `560:752` | `1248:1664` |
| 9:16 | `480:854` | `1080:1920` |

En image vers vidéo, `promptImage` accepte une URI d’image (image de début) ou un tableau d’un ou deux objets `{ uri, position }` avec `"first"` et/ou `"last"`. Chaque image peut s’utiliser seule, et `promptText` est facultatif. Réglez `ratio` sur `auto_1080p` (par défaut) ou `auto_480p` ; la sortie garde le format de l’image d’entrée. Consultez les [exigences d’entrée](/assets/inputs) pour les limites de taille et de format.

### Générer un aperçu {#render-a-preview}

Générez un aperçu 480p plus rapide pour vérifier un prompt, puis améliorez en 1080p la prise que vous gardez. Réglez `draft: true` ou indiquez un `ratio` en 480p (`auto_480p` en image vers vidéo, ou l’une des tailles 480p ci-dessus en texte vers vidéo). Quand `draft` vaut `true`, un `ratio` 1080p produit quand même un aperçu 480p dans ce format.

::sample kling-draft

Interrogez la tâche jusqu’à ce que `status` soit `SUCCEEDED`, puis gardez son ID pour l’amélioration.

### Améliorer un aperçu en 1080p {#enhance-a-preview-to-1080p}

Envoyez les requêtes d’amélioration à [texte vers vidéo](/api/text-to-video), même pour les aperçus créés en image vers vidéo. N’indiquez que `model` et `draftTaskId`. L’API refuse les requêtes qui associent `draftTaskId` à `promptText`, `ratio`, `duration` ou `draft: true`.

::sample kling-finish-draft

La tâche d’aperçu doit appartenir au même compte, avoir réussi et dater de moins de 14 jours. L’amélioration réutilise le prompt, les images et les réglages de l’aperçu pour produire la sortie 1080p. Consultez les [tarifs](/guides/pricing#video-generation-pricing) en 480p et 1080p.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 52 000 caractères. Facultatif. |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Choisie pour vous | `auto_480p`, `auto_1080p` |

## Prix {#price}

| | |
| --- | --- |
| Brouillon en 480p | 6,6 crédits par seconde, soit 0,066 $. Vous payez au moins 20 crédits. |
| 1080p | 24,6 crédits par seconde, soit 0,246 $. Vous payez au moins 74 crédits. |
| Exemple | Une vidéo 1080p de cinq secondes utilise 123 crédits, soit 1,23 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling_4_5

### À partir d’une image {#from-an-image}

::sample image-to-video--kling_4_5
