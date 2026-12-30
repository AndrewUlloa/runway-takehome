---
title: Projets et environnements
summary: Utilisez un projet par application. Votre organisation paie pour tous, et vous pouvez plafonner les dépenses de chacun.
type: concept
updated: 2026-12-30
related:
  - /usage/organizations-and-roles: Décidez qui peut faire quoi
  - /guides/api-keys: Créer et remplacer des clés
  - /usage/request-tags: Répartir l’utilisation dans un même projet
---

## Ce qui appartient à quoi {#what-belongs-where}

| Organization | Project |
| --- | --- |
| Crédits et paiements | Clés API |
| [Palier](/usage/tiers) et limites | Utilisation et requêtes passées |
| [Membres et rôles](/usage/organizations-and-roles) | Un plafond de dépenses mensuel, si vous en fixez un |

Tous les projets puisent dans les mêmes crédits et partagent les mêmes limites. Avoir plus de projets n’augmente ni les uns ni les autres.

> [!NOTE] Proposition
> Runway n’a pas encore d’organisations. Aujourd’hui, chaque projet a ses propres crédits, limites, membres et clés.

## Choisir comment séparer vos environnements {#choose-how-to-separate-your-environments}

| Comparaison | Un projet, une clé pour chacun | Un projet pour chacun |
| --- | --- | --- |
| Dépenses | Un seul plafond pour les deux | Un plafond pour chacun |
| Limites | Partagées : un test peut ralentir la production | Partagées aussi |
| Utilisation | Filtrez par clé ou par [étiquette](/usage/request-tags) | Consultez chaque projet |
| Idéal pour | Les petites équipes et les débuts | Les applications avec de vrais utilisateurs |

## Mettre en place la préproduction et la production {#set-up-staging-and-production}

1. Créez un projet pour chacun, par exemple « Acme staging » et « Acme production ».
2. Fixez un plafond mensuel bas pour la préproduction : une erreur n’y dépensera pas les crédits dont la production a besoin.
3. Créez une clé dans chaque projet, au nom du serveur qui l’utilise.
4. Enregistrez les deux sous le même nom, `RUNWAYML_API_SECRET`, dans les réglages de chaque serveur. Votre code reste ainsi le même.

Une nouvelle organisation commence au [palier 1](/usage/tiers) : achetez donc des crédits avant le lancement.
