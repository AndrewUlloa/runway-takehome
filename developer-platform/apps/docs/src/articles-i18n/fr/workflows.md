---
title: Workflows
summary: Créez un pipeline de génération en plusieurs étapes sous forme de graphe de nœuds dans l’application Runway, publiez-le comme point de terminaison privé et exécutez toutes les étapes en une seule requête. Chaque publication crée une version à appeler par son ID.
type: concept
updated: 2026-12-30
related:
  - /recipes: Les pipelines prêts à l’emploi de Runway
  - /model-routers: Choisir un modèle pour des requêtes isolées
  - /usage/request-tags: Voir le coût de chaque exécution
---

Un **Workflow** est un pipeline de génération que vous créez sous forme de graphe de nœuds dans l’application Runway et publiez comme point de terminaison privé sur Runway Dev. Une seule requête exécute toutes les étapes (modèle de langage qui rédige des prompts, modèles d’image et de vidéo, montage comme l’assemblage de clips ou l’ajout d’audio) et renvoie les sorties que vous avez choisi d’exposer.

## De quoi s’agit-il {#what-it-is}

Un Workflow est un graphe de nœuds, et chaque nœud a un seul rôle :

* Les **nœuds d’entrée** contiennent le texte, les images, la vidéo ou l’audio de départ.
* Les **nœuds de modèle** exécutent chacun un modèle d’image, de vidéo ou d’audio.
* Les **nœuds LLM** exécutent un modèle de langage qui écrit ou réécrit du texte, en général des prompts pour les nœuds suivants.
* Les **nœuds utilitaires** gèrent les étapes intermédiaires : extraire une image, assembler des clips, ajouter de l’audio ou décomposer du JSON en valeurs distinctes.

Vous reliez la sortie d’un nœud à une entrée de même type (texte, image, vidéo ou audio) du nœud suivant. Lors de la publication, vous choisissez les entrées et les sorties à exposer.

## Comment ça marche {#how-it-works}

Chaque publication crée une **version** dotée de son propre ID. Appeler `POST /v1/workflows/{id}` avec cet ID lance une **exécution** (invocation) du graphe, dont vous suivez l’état jusqu’à la fin.

Une version publiée conserve le graphe d’origine. Modifier le Workflow dans l’application Runway ne la change pas ; publier à nouveau crée une version avec un nouvel ID, et votre intégration n’évolue que lorsque vous changez l’ID appelé.

## Quand en utiliser un {#when-to-use-one}

Utilisez un **Workflow** lorsqu’un pipeline comporte plusieurs étapes propres à votre produit, ou que des personnes qui ne codent pas doivent l’ajuster. Utilisez une [recette](/recipes) si Runway propose déjà la ressource voulue sous forme de point de terminaison prêt à l’emploi, un [Model Router](/model-routers) pour des générations isolées où le modèle est choisi à chaque requête, et un [modèle de base](/guides/models) si une étape sur un modèle suffit.

Un Workflow exécute les mêmes étapes à chaque requête ; un graphe n’a ni conditions ni boucles. Si l’exécution d’une étape dépend d’un résultat précédent, appelez les étapes, ou plusieurs Workflows, depuis votre propre code.

| | |
| --- | --- |
| Une requête par pipeline | Envoyez les entrées une fois et lisez les sorties d’une seule exécution, au lieu d’enchaîner et d’attendre chaque génération dans votre code. |
| Créé et testé visuellement | Exécutez les nœuds un par un dans l’application Runway jusqu’au résultat voulu, puis publiez. Aucun code n’est nécessaire pour modifier le pipeline. |
| Des points de terminaison versionnés | Chaque publication a son propre ID : vous décidez quand votre intégration passe à une nouvelle version. |
| Des erreurs par nœud | Si une étape échoue, l’exécution indique quel nœud a échoué et pourquoi, avec les sorties qui ont abouti. |

## Premiers pas {#get-started}

- [Publier un Workflow](/workflows/publishing) : associez un espace de travail de l’application Runway à votre projet, publiez un Workflow comme point de terminaison et trouvez son ID dans le portail développeur.
- [Exécuter un Workflow](/workflows/running) : définissez les entrées par ID de nœud, attendez la fin de l’exécution, puis lisez les sorties, les erreurs des nœuds et le coût.
- [Référence de l’API](/api) : parcourez les points de terminaison des Workflows dans l’explorateur d’API interactif.
