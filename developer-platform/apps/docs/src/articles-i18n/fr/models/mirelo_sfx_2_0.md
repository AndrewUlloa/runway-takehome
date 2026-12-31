---
title: Mirelo SFX 2.0
summary: Effets sonores de 10 minutes maximum à partir d’un texte ou synchronisés avec une vidéo. La sortie ne contient que l’audio.
type: model
makes: audio
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `mirelo_sfx_2_0`
Prix: 0,02 $ par seconde
Créé par: Mirelo
```

::playground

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

::sample sound-effect--mirelo_sfx_2_0

### Accompagner une vidéo {#match-a-video}

::sample video-to-audio--mirelo_sfx_2_0
