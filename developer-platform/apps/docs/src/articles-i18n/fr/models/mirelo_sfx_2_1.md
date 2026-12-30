---
outdated: true
title: Mirelo SFX 2.1
summary: Des effets sonores à partir d’un texte, ou adaptés à une vidéo.
type: model
makes: audio
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `mirelo_sfx_2_1`
Prix: 0,02 $ par seconde
Créé par: Mirelo
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des effets sonores](/guides/audio) à partir d’une description.
- Du son adapté à une vidéo que vous envoyez.
- Jusqu’à 4 versions à la fois, avec `numVariants`.

À partir d’une vidéo, vous recevez seulement le son. La vidéo peut durer 10 minutes, et `duration` ne peut pas la dépasser.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 000 caractères |
| Vidéo | Une seule |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Durée | 0,1 à 600 secondes |
| Fichiers | MP3, WAV |

## Prix {#price}

| | |
| --- | --- |
| Son | 2 crédits par seconde pour chaque version |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Mirelo. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### Effets sonores {#sound-effects}

::sample sound-effect--mirelo_sfx_2_1

### Accompagner une vidéo {#match-a-video}

::sample video-to-audio--mirelo_sfx_2_1
