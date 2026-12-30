---
outdated: true
title: Hunyuan 3D 3.1 Pro
summary: Des objets 3D à partir d’un texte ou de 8 vues au maximum.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envoyer une requête et récupérer l’objet
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `hunyuan_3d_3_1_pro`
Prix: À partir de 0,38 $ par objet
Créé par: Tencent
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers 3D](/guides/3d).
- [Images vers 3D](/guides/3d).

Les matériaux prêts pour l’éclairage s’activent avec `enablePbr`. Ajoutez une vue de face. Les images ont de 128 à 5 000 pixels de chaque côté, et 8 Mo au maximum.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 024 caractères |
| Images | Jusqu’à 8. Il en faut au moins une. |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Nombre de faces | 40 000 à 1 500 000 |
| Fichier | GLB |

## Prix {#price}

| | |
| --- | --- |
| N’importe quel objet | 38 crédits par objet, soit 0,38 $ |
| Matériaux prêts pour l’éclairage | 15 crédits de plus |
| Plusieurs images | 15 crédits de plus |
| Nombre de faces de votre choix | 15 crédits de plus |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Tencent. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-mesh--hunyuan_3d_3_1_pro

### À partir d’images {#from-images}

::sample image-to-mesh--hunyuan_3d_3_1_pro

## Envoyer deux vues {#send-two-views}

::sample mesh-from-two-views
