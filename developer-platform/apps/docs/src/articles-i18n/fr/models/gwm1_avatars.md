---
outdated: true
title: Characters
summary: Un personnage qui parle, en direct ou dans une vidéo.
type: model
makes: realtime
added: 2026-08-06
updated: 2026-12-30
related:
  - /characters/quickstart: Parler à un personnage en quelques minutes
  - /guides/pricing#characters: Ce que coûte une session
---

```facts
ID du modèle: `gwm1_avatars`
Prix: 0,02 $ au départ, puis 0,02 $ toutes les 6 secondes
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Une conversation en direct](/characters) avec une personne sur votre site.
- Une vidéo du personnage qui lit votre script ou suit votre enregistrement.

Une session en direct dure de 10 secondes à 30 minutes. La personne voit et entend le personnage, et il lui répond.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Script | Jusqu’à 5 000 caractères |
| Session en direct | De 10 secondes à 30 minutes |
| Personnalité | Jusqu’à 10 000 caractères |
| Outils | Jusqu’à 20 |

## Prix {#price}

| | |
| --- | --- |
| Session en direct | 2 crédits au départ, puis 2 toutes les 6 secondes |
| Vidéo | 1 crédit pour 3 secondes, avec un minimum de 2 |
| Script écrit | 1 crédit de plus pour 50 caractères |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### Créer une vidéo {#make-a-video}

::sample avatar-video

### Démarrer une session en direct {#start-a-live-session}

::sample create-realtime-session
