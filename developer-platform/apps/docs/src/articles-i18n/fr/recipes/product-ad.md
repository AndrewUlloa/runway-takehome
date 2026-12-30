---
title: Product Ad
summary: La recette Product Ad génère des vidéos publicitaires cinématographiques à partir d’images de votre produit, de références de style facultatives et d’une direction créative.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: des visuels de campagne fixes plutôt que de la vidéo
  - /recipes/product-ugc: des vidéos promotionnelles de type influenceur
---

```facts
Coût: À partir de 2,00 $
Résultat: Une vidéo
Vous envoyez: De 1 à 10 photos
Version: `2026-07`
```

::playground

La recette **Product Ad** transforme des images de votre produit en une vidéo publicitaire soignée et cinématographique. Fournissez une ou plusieurs photos, des références de style facultatives et une direction créative : elle renvoie une vidéo prête à diffuser sur vos canaux payants et organiques.

## Comment ça marche {#how-it-works}

Envoyez une ou plusieurs images du produit, puis orientez le résultat avec des références de style facultatives, `productInfo` et un `userConcept` décrivant la direction créative. La recette analyse le produit, crée un storyboard et produit une courte vidéo. Elle renvoie une tâche à attendre pour obtenir le résultat final.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Figez-la sur `2026-07` (version publique actuelle) ou `2026-06`. Utilisez `unsafe-latest` pour suivre la dernière version stable. |
| `productImages` | Oui | D’une à dix images de référence du produit, sous forme d’objets `{ uri }`, idéalement sous plusieurs angles. La première sert de référence principale. |
| `styleImages` | Non | Jusqu’à quatre images de référence de style (`{ uri }`) définissant l’éclairage, la palette et l’ambiance. Si vous en fournissez plusieurs, elles forment une planche d’ambiance. |
| `productInfo` | Non | Description et caractéristiques du produit pour guider la direction créative (2500 caractères maximum). |
| `userConcept` | Non | Direction créative : ton de la marque, détails de la scène, éclairage, mouvements de caméra et récit (3500 caractères maximum). |
| `ratio` | Non | Format de sortie : `1280:720`, `720:1280`, `960:960`, `834:1112`, `1920:1080`, `1080:1920`, `1440:1440` ou `1248:1664`. |
| `duration` | Non | Durée de la sortie en secondes (de 4 à 15). 10 par défaut. |
| `audio` | Non | Indique s’il faut générer de l’audio. `false` par défaut. |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Exemple {#example}

::sample product-ad

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et l’URL de la vidéo : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* **Montrez le produit sous plusieurs angles.** Fournissez des images de référence du produit sous plusieurs angles (face, dos et côtés) pour que le modèle le représente fidèlement et de façon cohérente dans toute la vidéo.
* Utilisez des photos en haute résolution où le produit se détache nettement du fond.
* Gardez le produit centré et dégagé ; évitez les fonds chargés dans l’image de référence.
* Utilisez `userConcept` pour décrire la scène et la direction ; laissez les images définir l’apparence du produit.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Product Ad](/api/product-ad) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
