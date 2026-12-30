---
outdated: true
title: Paliers d’utilisation
summary: Votre palier fixe le nombre de tâches simultanées, de générations par jour et le montant que vous pouvez dépenser.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: Que faire quand vous atteignez une limite
  - /usage/autobilling: L’effet du plafond de dépenses sur les paiements automatiques
  - /guides/enterprise: Aller au-delà du palier le plus élevé
---

## Le fonctionnement des paliers {#how-tiers-work}

Votre organisation a un palier, et ses projets partagent les limites. Il augmente tout seul, sans attente, dès que vous avez acheté assez de crédits. Les limites se comptent séparément pour chaque modèle. Au palier 3, vous pouvez exécuter en même temps cinq vidéos Gen-4.5 et cinq vidéos Veo 3.1.

> [!NOTE] Proposition
> Aujourd’hui, chaque projet a son propre palier, ses crédits et ses limites.

| Palier | Total des crédits achetés | Dépense maximale sur 30 jours |
| --- | --- | --- |
| Palier 1 | Votre point de départ | 100 $ |
| Palier 2 | 50 $ | 500 $ |
| Palier 3 | 100 $ | 2 000 $ |
| Palier 4 | 1 000 $ | 20 000 $ |
| Palier 5 | 5 000 $ | 100 000 $ |

## Tâches simultanées, pour chaque modèle {#tasks-at-once-for-each-model}

| Type de modèle | Palier 1 | Palier 2 | Palier 3 | Palier 4 | Palier 5 |
| --- | --- | --- | --- | --- | --- |
| Vidéo et Characters | 1 | 3 | 5 | 10 | 20 |
| Image | 2 | 3 | 5 | 10 | 20 |
| Agrandissement | 2 | 3 | 5 | 10 | 20 |
| Audio | 1 | 3 | 5 | 10 | 20 |
| Parole et musique | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

Les tâches en trop attendent avec le statut `THROTTLED`. Quand Runway est très sollicité, il peut s’en exécuter moins. Si vous en dépendez, demandez un nombre garanti.

## Générations sur 24 heures, pour chaque modèle {#generations-in-24-hours-for-each-model}

| Type de modèle | Palier 1 | Palier 2 | Palier 3 | Palier 4 | Palier 5 |
| --- | --- | --- | --- | --- | --- |
| Vidéo | 50 | 500 | 1 000 | 5 000 | 25 000 |
| Image | 200 | 1 000 | 2 000 | 10 000 | 30 000 |
| Agrandissement | 200 | 1 000 | 2 000 | 10 000 | 30 000 |
| Audio | 50 | 500 | 1 000 | 5 000 | 25 000 |
| Parole et musique | 50 | 1 000 | 2 000 | 10 000 | 30 000 |
| 3D | 50 | 500 | 1 000 | 5 000 | 25 000 |

Au-delà de ce nombre, une nouvelle requête reçoit un `429`. Le compte porte sur les dernières 24 heures : il baisse donc peu à peu, et non à minuit.

## Quelle ligne pour quel modèle {#which-row-a-model-uses}

- **Agrandissement** couvre [Ruby](/models/ruby), [Enhance Frame Rate](/models/enhance_frame_rate) et les modèles d’agrandissement Magnific.
- **Parole et musique** couvre les modèles Eleven, Fish Audio et ACE Music.
- Tous les formats d’un modèle partagent un même compteur. Une vidéo 4K de [Seedance 2.5](/models/seedance2_5), [Seedance 2.6](/models/seedance2_6) ou [HappyWan Prime](/models/happywan_prime) compte autant qu’une vidéo 720p.

Il n’y a pas de limite de requêtes par minute.

## Demander davantage {#ask-for-more}

Envoyez une demande d’exception depuis votre page d’utilisation. Une [offre Enterprise](/guides/enterprise) peut aussi garantir le nombre de tâches simultanées.
