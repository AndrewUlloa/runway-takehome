---
outdated: true
title: Aleph 2.0
summary: Modifie une vidéo que vous avez déjà, à partir d’un prompt.
type: model
makes: video
added: 2026-06-02
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /guides/professional-outputs: ProRes, suites d’images et HDR
---

```facts
ID du modèle: `aleph2`
Prix: 0,28 $ par seconde
Durée: Celle de votre vidéo
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Modifie une vidéo](/guides/video#edit-a-video-you-have) à partir d’un prompt, ou de 5 images au maximum que vous avez retouchées.
- [Des fichiers pour le montage](/guides/professional-outputs), dont ProRes, suites de PNG et HDR.

Le résultat garde la durée et la taille de votre vidéo, jusqu’en 1080p. Votre vidéo peut durer de 2 à 30 secondes, à 30 images par seconde ou moins.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 000 caractères. Facultatif. |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Taille | La taille de votre vidéo, jusqu’en 1080p |
| Format | À changer avec `targetAspectRatio` |

## Prix {#price}

| | |
| --- | --- |
| MP4 | 28 crédits par seconde, soit 0,28 $ |
| Minimum à payer | 56 crédits, soit 0,56 $ |
| ProRes ou PNG | 5 crédits de plus par seconde |
| 10 bits et HDR | 20 crédits de plus par seconde, ou 40 au-delà de 4 mégapixels |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample video-to-video--aleph2
