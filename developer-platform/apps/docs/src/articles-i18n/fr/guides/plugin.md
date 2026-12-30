---
outdated: true
title: Installer le plugin
summary: Apprenez à votre agent de code à utiliser Runway Dev. Une seule installation ajoute les compétences et connecte votre compte.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Connectez-vous sans le plugin
  - /guides/setup: Créez la clé dont votre application a besoin
---

## Ce qu’il ajoute {#what-it-adds}

- **Une connexion à votre compte.** Votre agent peut consulter les modèles, les limites et les prix, configurer des Model Routers, gérer des Characters et trouver pourquoi une tâche a échoué.
- **Des compétences.** Elles montrent à l’agent comment utiliser les SDK, les modèles, les Model Routers, les Characters, les Recipes et les Workflows.

Le plugin ne crée ni images ni vidéos. Votre application s’en charge avec l’API.

## Codex {#codex}

Lancez ceci dans un terminal. La dernière ligne ouvre votre navigateur pour que vous vous connectiez. Démarrez ensuite une nouvelle session.

::sample install-the-coding-agent-plugin--codex

Vous pouvez aussi trouver Runway Dev dans l’onglet **Plugins**, ou saisir `/plugins` dans la ligne de commande de Codex. Installez-le à un seul endroit. L’extension Codex pour éditeurs de code n’accepte pas les plugins.

## Cursor {#cursor}

Saisissez ceci dans le chat Agent, puis sélectionnez **Install**.

::sample install-the-coding-agent-plugin--cursor

Vous pouvez aussi ouvrir **Customize** dans la barre latérale et chercher Runway Dev.

## Grok Bot {#grok-bot}

Sur un Mac où Grok Bot est installé, lancez ceci et confirmez avec **Add**. Runway Dev doit alors apparaître sous **Installed** dans **Connect apps**.

::sample install-the-coding-agent-plugin--grok-bot

## Claude Code {#claude-code}

Lancez ceci dans un terminal, connectez-vous, puis démarrez une nouvelle session. Cela fonctionne aussi pour l’onglet Code de l’application de bureau Claude.

::sample install-the-coding-agent-plugin--claude-code

Avant la version 2.1.186, connectez-vous en lançant `/mcp` dans une session au lieu d’utiliser la dernière ligne.

Si vous avez déjà une version plus ancienne du plugin, mettez-la à jour et redémarrez.

::sample install-the-coding-agent-plugin--claude-code-update

Dans Claude, la connexion ne peut pas créer de Character. Créez-le d’abord dans votre compte.

## Autres agents {#other-agents}

[Connectez le MCP](/guides/mcp), puis installez les compétences. Remplacez `<agent>` par le nom de votre agent, comme `gemini-cli` ou `github-copilot`.

::sample install-the-coding-agent-plugin--other-agents

Toute intégration a besoin des deux premières compétences. Ajoutez-en d’autres selon votre projet, et ajoutez `-g` pour les installer dans tous vos projets.

| Compétence | Contenu |
| --- | --- |
| `runway-dev-setup` | Votre compte et votre projet |
| `runway-dev` | Documentation, clés, SDK et erreurs |
| `runway-dev-models` | Modèles de vidéo, d’image et de son |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Characters et sessions en direct |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Workflows publiés |

> [!WARNING] Installez les compétences d’une seule façon
> Le plugin les inclut déjà. Si vous les installez aussi séparément, l’agent charge chaque compétence deux fois.

## Vérifier qu’elle fonctionne {#check-that-it-works}

Demandez à votre agent à quel compte Runway Dev il est connecté. Essayez ensuite une première demande, comme « Aide-moi à comprendre pourquoi cette tâche Runway a échoué ».

Effectuez la connexion vous-même et ne mettez pas votre clé API dans les réglages du plugin.
