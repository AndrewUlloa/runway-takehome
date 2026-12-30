---
title: Model Routers
summary: Dirigez automatiquement les requêtes de génération vers le bon modèle, pour la vidéo, l’image et l’audio. Définissez une fois votre préférence d’optimisation et un prix plafond, puis appelez un seul point de terminaison par modalité, sans figer de modèle dans le code.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Tous les modèles qu’un routeur peut choisir
  - /guides/choose-a-model: En choisir un vous-même
  - /recipes: Obtenir une publicité finie en un seul appel
---

Au lieu de construire votre intégration autour d’un seul modèle, créez un **Model Router** et laissez la plateforme choisir le meilleur modèle selon vos préférences. Vous définissez ce que « meilleur » signifie pour votre cas d’usage (coût, latence ou qualité), et le routeur choisit le bon modèle pour chaque requête.

Lorsque de nouveaux modèles sortent, votre routage suit automatiquement ces préférences : vous profitez des derniers modèles sans toucher à votre intégration.

## De quoi s’agit-il {#what-it-is}

Un Model Router est une configuration nommée et réutilisable, créée dans le [portail développeur](/console/keys), qui réunit vos préférences de routage. Chaque routeur reçoit un ID de configuration stable à transmettre dans vos requêtes : votre intégration désigne ainsi votre *préférence* plutôt qu’un modèle précis.

Vous pouvez créer autant de routeurs que nécessaire, un par cas d’usage. Une application créative peut avoir un routeur **Draft** réglé pour la latence et un routeur **Final Export** réglé pour la qualité, chacun appelé par son propre ID et optimisé pour son contexte.

Une même configuration peut servir pour la vidéo, l’image et l’audio : la modalité découle du point de terminaison appelé (`/v1/generate/video`, `/v1/generate/image` ou `/v1/generate/audio`).

Les points de terminaison des routeurs utilisent des valeurs `aspectRatio` indépendantes du modèle, comme `16:9`. Ceux des modèles utilisent des valeurs `ratio` propres à chacun, comme `1280:720`. Ces valeurs ne sont pas interchangeables. Consultez [Générer avec un Model Router](/model-routers/generating) pour les requêtes routées et la [référence de l’API](/api.md) pour le schéma exact.

## Comment ça marche {#how-it-works}

Un Model Router traite chaque requête en deux étapes. Il réduit d’abord le catalogue aux modèles qui *pourraient* y répondre : ceux que vous avez activés, qui offrent les capacités requises et restent sous le prix plafond fixé pour cette modalité. Il choisit ensuite le meilleur parmi ceux-ci selon votre préférence de coût, de latence ou de qualité.

La réponse JSON indique le modèle exécuté et son coût. Si aucun modèle ne répond à votre requête selon la configuration, elle échoue avec une [erreur « aucun modèle éligible »](/model-routers/generating#no-eligible-model).

## Quand en utiliser un {#when-to-use-one}

Utilisez un Model Router si vous voulez que la plateforme choisisse le modèle et maintienne ce choix selon vos priorités. Utilisez directement un [modèle de base](/guides/models) lorsqu’un cas d’usage doit toujours s’appuyer sur un modèle précis.

| | |
| --- | --- |
| Des coûts prévisibles | Fixez une dépense maximale par génération : aucune requête ne pourra dépasser le budget défini pour ce cas d’usage. |
| Moins de maintenance | Configurez un routeur une fois et appelez-le par son ID. Inutile de mettre à jour votre intégration à chaque nouveau modèle ou changement de prix. |
| Des décisions transparentes | Chaque réponse indique le modèle exécuté et son coût, pour que vous puissiez vérifier que le routeur se comporte comme prévu. |
| Accès automatique aux nouveaux modèles | Les nouveaux modèles deviennent automatiquement éligibles (si vous le souhaitez) : votre routage s’améliore sans modification de code. |

## Premiers pas {#get-started}

- [Configurer un Model Router](/model-routers/configuration) : créez une configuration dans le portail développeur et obtenez son ID.
- [Générer avec un routeur](/model-routers/generating) : appelez le point de terminaison vidéo, image ou audio avec un ID de configuration, lisez la réponse et validez le routage par un essai à blanc HTTP.
- [Utiliser l’API](/guides/using-the-api) : le fonctionnement des tâches dans toute l’API — envoyer une requête, suivre son état et récupérer le résultat.
