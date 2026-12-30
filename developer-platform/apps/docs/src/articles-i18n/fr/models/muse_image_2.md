---
outdated: true
title: Muse Image 2
summary: Crée et retouche des images, avec 10 références au maximum.
type: model
makes: image
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `muse_image_2`
Prix: 0,01 $ par image
Créé par: Meta
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

Donnez à une image un `tag` de 3 à 16 lettres, chiffres ou tirets bas, puis écrivez `@tag` dans le prompt. Chaque image a 5 000 pixels au maximum de chaque côté.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 32 000 caractères |
| Images de référence | Jusqu’à 10 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` |
| Choisie pour vous | `auto` |
| Images par requête | 1 à 10 |
| Fichiers | WebP, PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 1 crédit par image, soit 0,01 $ |
| Références | Sans supplément |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Meta. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--muse_image_2
