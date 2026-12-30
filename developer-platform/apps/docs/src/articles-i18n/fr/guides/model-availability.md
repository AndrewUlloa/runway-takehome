---
title: Disponibilité des modèles
summary: Un modèle peut être nouveau, bientôt retiré, retiré ou désactivé par votre administrateur. Sa page vous le dit.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Tous les modèles disponibles
  - /model-routers: Changer de modèle sans modifier votre code
  - /changelog: Nouveaux modèles et modèles retirés
---

## Ce que signifie chaque état {#what-each-state-means}

| | |
| --- | --- |
| Disponible | Les requêtes fonctionnent |
| Bientôt retiré | Les requêtes fonctionnent jusqu’à la date indiquée sur la page |
| Retiré | Les requêtes échouent |
| Désactivé | Le modèle fonctionne, mais pas pour votre organisation |

## Bientôt retiré {#retiring}

Quand Runway fixe une date, la page du modèle affiche un avis comme celui-ci. Aucun modèle n’a de date pour le moment.

> [!WARNING] Exemple : ce modèle sera retiré le [date]
> Après cette date, les requêtes échouent. L’avis indique le modèle à utiliser à la place.

1. Lisez la page du nouveau modèle. Son prix et ses limites peuvent être différents.
2. Cherchez l’ancien ID de modèle dans votre code et vos réglages.
3. Envoyez les mêmes requêtes aux deux et comparez les résultats.
4. Modifiez votre application en production avant la date.

## Retiré {#retired}

Les requêtes échouent dès qu’un modèle est retiré. Sa page reste en ligne, pour que les anciens liens fonctionnent et que vous voyiez ce qui l’a remplacé.

| | |
| --- | --- |
| [Gen-4 Aleph](/models/gen4_aleph) | Retiré le 30 juillet 2026. Utilisez Aleph 2.0. |
| [Gen-3 Alpha Turbo](/models/gen3a_turbo) | Retiré le 30 juillet 2026. Utilisez Gen-4.5 ou Gen-4 Turbo. |

## Désactivé par votre administrateur {#turned-off-by-your-admin}

Une organisation peut choisir les modèles que ses projets utilisent. Cette fonction est proposée. Si un modèle est désactivé pour vous, sa page l’indiquerait ainsi :

> [!INFO] Exemple : votre administrateur a désactivé ce modèle
> Vous pouvez lire sa page, mais les requêtes de votre organisation échouent. Adressez-vous à un administrateur si vous en avez besoin.

La liste des modèles l’indiquerait aussi. Ces modèles sont fictifs :

::restricted

[Voyez qui peut modifier ce réglage](/usage/organizations-and-roles).

## Éviter les surprises {#avoid-surprises}

- Gardez l’ID du modèle dans un réglage, pour pouvoir le changer sans nouvelle version de votre application.
- Suivez le [journal des modifications](/changelog), où sont annoncés les nouveaux modèles et les retraits.
- Utilisez un [Model Router](/model-routers) si vous n’avez pas besoin d’un modèle précis.
