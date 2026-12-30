---
outdated: true
title: Workflows
summary: Créez plusieurs étapes dans l’application Runway, publiez-les, puis lancez-les toutes avec une seule requête.
type: concept
updated: 2026-12-30
related:
  - /recipes: Les pipelines prêts à l’emploi de Runway
  - /model-routers: Choisir un modèle pour des requêtes isolées
  - /usage/request-tags: Voir le coût de chaque exécution
---

## Ce qu’est un workflow {#what-a-workflow-is}

Un workflow est un graphe d’étapes, appelées nœuds. Vous le créez dans l’application Runway et reliez le résultat d’un nœud au suivant.

| | |
| --- | --- |
| Entrée | Le texte, l’image, la vidéo ou le son de départ |
| Modèle | Crée une image, une vidéo ou un son |
| LLM | Écrit du texte, souvent un prompt pour un nœud suivant |
| Utilitaire | Fait de petites tâches, comme assembler des clips ou extraire une image d’une vidéo |

## De l’application à votre code {#from-the-app-to-your-code}

```states
# Dans l’application Runway
Créer: Reliez les nœuds et testez-les
Publier: Choisissez les entrées et les sorties visibles

# Dans votre code
Lancer: Envoyez l’ID de la version et vos entrées
Récupérer: Lisez les sorties à la fin de l’exécution
```

Chaque publication crée une nouvelle version, avec son propre ID. Vos modifications ultérieures dans l’application ne la changent pas : votre code continue de fonctionner jusqu’à ce que vous passiez au nouvel ID.

## Quand en utiliser un {#when-to-use-one}

- Vos étapes sont propres à votre produit, et aucune [recette](/recipes) ne les couvre.
- Des personnes qui n’écrivent pas de code veulent modifier les étapes.
- Vous voulez une seule requête à la place de plusieurs.

Un workflow exécute toujours les mêmes étapes. Il ne peut pas en sauter ou en répéter une selon un résultat. Si vous en avez besoin, faites les appels depuis votre propre code.

## Premiers pas {#get-started}

```cards
[Publier un workflow](/workflows/publishing): Associez votre espace de travail et obtenez un ID.
[Lancer un workflow](/workflows/running): Envoyez des entrées, puis lisez les sorties.
```
