---
outdated: true
title: Appel d’outils
summary: Laissez un personnage chercher une information ou modifier la page tout en parlant.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Écrire des outils qui fonctionnent à chaque fois
  - /characters/tools/reference: Toutes les limites au même endroit
---

## Ce qui se passe quand un outil est appelé {#what-happens-when-a-tool-is-called}

```states
# La personne
Demande: Où est ma commande 12345 ?
# Le personnage
Choisit: Il prend l’outil qui convient
# Votre code
S’exécute: Il affiche quelque chose ou trouve la réponse
# Le personnage
Répond: Il dit ce qu’il a trouvé
```

Le personnage envoie le nom de l’outil et ce qu’il a entendu :

::sample tool-call

## Choisir le type d’outil {#choose-the-kind-of-tool}

| Outil client | Outil serveur |
| --- | --- | --- |
| S’exécute dans | Le navigateur de la personne | Votre serveur |
| Idéal pour | Ouvrir une fenêtre, aller à une page, montrer quelque chose | Les commandes, les comptes, les prix, tout ce qui est privé |
| Le personnage connaît le résultat | Non | Oui |
| Type dans l’API | `client_event` | `backend_rpc` |

Une même session peut utiliser les deux, avec 20 outils au total.

```cards
[Outils client](/characters/tools/client-tools): Laissez le personnage modifier la page.
[Outils serveur](/characters/tools/server-tools): Laissez le personnage chercher une réponse.
```
