---
title: Installer le plugin Runway Dev
summary: Installez le plugin Runway Dev dans Codex, Cursor, Grok Bot ou Claude Code pour donner à votre agent de codage le MCP et les skills Runway Dev en une seule étape.
type: guide
updated: 2026-12-30
related:
  - /guides/mcp: Connectez-vous sans le plugin
  - /guides/setup: Créez la clé dont votre application a besoin
---

Le plugin Runway Dev prépare votre agent de codage à utiliser Runway Dev en une seule installation. Il réunit deux éléments :

* **Le MCP Runway Dev** connecte l’agent à votre compte Runway Dev. L’agent peut vérifier les modèles disponibles pour votre projet, avec leurs limites et leurs prix, configurer des Model Routers, gérer des personnages et examiner les tâches échouées et les décisions de routage.
* **Les skills** montrent à l’agent comment intégrer l’API avec les SDK officiels et comment créer avec les modèles, les Model Routers, les personnages, les recettes et les Workflows.

Le plugin ne génère pas de médias. Les générations s’exécutent dans votre application, via l’API.

> [!NOTE] Astuce
> Installez le plugin si votre agent le prend en charge : une seule installation met en place le MCP Runway Dev et les skills. Pour les agents sans prise en charge des plugins, suivez [Autres agents](#other-agents).

## Codex {#codex}

Exécutez ces commandes dans un terminal :

::sample install-the-coding-agent-plugin--codex

La dernière commande ouvre votre navigateur pour vous connecter à votre compte Runway Dev. Lancez une nouvelle session Codex pour utiliser le plugin.

Runway Dev figure aussi dans l’annuaire de plugins commun à ChatGPT et Codex. Pour l’installer depuis celui-ci, ouvrez [Runway Dev dans l’annuaire de plugins](https://chatgpt.com/plugins/plugin_asdk_app_6ad36f4026088191ac7238d242beecad), recherchez-le dans l’onglet **Plugins** ou saisissez `/plugins` dans la CLI de Codex. N’utilisez qu’une seule source, pour que l’agent ne charge pas les skills en double.

L’extension Codex pour IDE ne prend pas en charge les plugins.

## Cursor {#cursor}

Saisissez ceci dans le chat Agent de Cursor, puis sélectionnez **Install** :

::sample install-the-coding-agent-plugin--cursor

Vous pouvez aussi ouvrir **Customize** dans la barre latérale, rechercher **Runway Dev**, sélectionner **Install** et choisir la portée utilisateur ou projet. Le plugin est répertorié sur le [Cursor Marketplace](https://cursor.com/marketplace/runway/runway-api).

## Grok Bot {#grok-bot}

Ouvrez [Runway Dev pour Grok Bot](https://x.ai/bot/plugin/78556856), sélectionnez **Add to Grok Bot** et confirmez avec **Add** dans Grok Bot. Sur un Mac où Grok Bot est installé, vous pouvez ouvrir le même lien d’installation depuis un terminal :

::sample install-the-coding-agent-plugin--grok-bot

Vérifiez que Runway Dev apparaît sous **Installed** dans **Connect apps**.

## Claude Code {#claude-code}

Exécutez ces commandes dans un terminal :

::sample install-the-coding-agent-plugin--claude-code

La dernière commande ouvre votre navigateur pour vous connecter à votre compte Runway Dev. Avec une version de Claude Code antérieure à 2.1.186, exécutez plutôt `/mcp` dans une session et sélectionnez le serveur Runway Dev. Lancez une nouvelle session Claude Code pour utiliser le plugin. Ces étapes fonctionnent aussi dans l’onglet Code de l’application de bureau Claude.

Dans une session Claude Code, vous pouvez aussi l’installer avec `/plugin install runway-api@claude-plugins-official`. Le plugin est répertorié sous [Runway Dev dans l’annuaire de plugins d’Anthropic](https://claude.com/plugins/runway-dev).

Si vous avez installé une version antérieure du plugin, mettez-la à jour, puis redémarrez Claude Code :

::sample install-the-coding-agent-plugin--claude-code-update

Si vous aviez configuré Runway Dev autrement dans Claude Code, supprimez d’abord cette configuration pour que votre agent ne le charge pas en double.

Le plugin se connecte à un point de terminaison MCP propre à Claude, qui ne permet pas de créer de personnages. Créez-les dans votre compte Runway Dev.

Dans Claude Chat et Cowork, installez Runway Dev depuis l’annuaire de plugins pour ajouter les skills, puis ajoutez le MCP Runway Dev comme connecteur. Consultez [Connecter Runway Dev](/guides/mcp#claude-desktop).

## Autres agents {#other-agents}

Les agents compatibles avec MCP et Agent Skills, mais pas avec le plugin, peuvent configurer ces deux éléments séparément.

1. Connectez le MCP Runway Dev. L’URL du serveur est `https://dev.runwayml.com/mcp`. La configuration de chaque client est décrite dans [Connecter Runway Dev](/guides/mcp).

2. Installez les skills en remplaçant `<agent>` par le nom de votre agent dans la liste des [agents pris en charge](https://github.com/vercel-labs/skills/blob/main/docs/agents.md), comme `gemini-cli` ou `github-copilot` :

::sample install-the-coding-agent-plugin--other-agents

Cette commande installe `runway-dev-setup` et `runway-dev`, nécessaires à toute intégration, ainsi que `runway-dev-models` pour les points de terminaison des modèles. Pour utiliser les Model Routers, les personnages, les recettes ou les Workflows, ajoutez aussi le skill correspondant, par exemple `--skill runway-dev-characters`.

## Skills {#skills}

Le plugin inclut les sept skills. Si vous les installez séparément, incluez toujours `runway-dev-setup` et `runway-dev`, puis ajoutez les skills adaptés à votre projet :

| Compétence | Ce qu’il couvre |
| - | - |
| `runway-dev-setup` | Connexion de votre compte et de votre projet Runway Dev |
| `runway-dev` | Documentation à jour, identifiants, SDK et erreurs pour toute intégration |
| `runway-dev-models` | Points de terminaison des modèles vidéo, image et audio |
| `runway-dev-model-routers` | Model Routers |
| `runway-dev-characters` | Personnages et sessions en temps réel |
| `runway-dev-recipes` | Recipes |
| `runway-dev-workflows` | Workflows publiés |

`npx skills add` installe dans le projet en cours. Ajoutez `-g` pour installer dans tous les projets.

> [!WARNING] Attention
> N’installez les skills que d’une seule façon. Si vous avez installé le plugin, n’exécutez pas aussi `npx skills add` : votre agent aurait chaque skill en double.

## Après l’installation {#after-you-install}

Si vous n’êtes pas encore connecté, votre agent vous demande de vous connecter à votre compte Runway Dev dans le navigateur lors de sa première utilisation. Effectuez vous-même cette connexion, sans demander à l’agent de l’automatiser. Si vous n’avez pas encore de compte, [créez-en un](/sign-up).

Pour vérifier la connexion, demandez à votre agent à quel compte Runway Dev il est connecté. Essayez ensuite une première tâche :

* « Aide-moi à intégrer la génération de vidéos dans cette application. »
* « Aide-moi à comprendre l’échec d’une tâche Runway. »
* « Configure un Model Router pour privilégier les modèles les moins chers. »

Votre application effectue ses propres appels API avec une clé API Runway, créée dans votre compte Runway Dev et stockée sur votre serveur sous le nom `RUNWAYML_API_SECRET`. Ne placez jamais la clé dans la configuration du plugin ou du MCP. Consultez [Créer votre compte](/guides/setup).
