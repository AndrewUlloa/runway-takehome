---
title: Connecter Runway Dev
summary: Connectez Cursor, Claude Desktop, Claude Code ou Codex à votre compte Runway Dev via MCP. OAuth uniquement. Aucune clé API n’est requise dans la configuration du client.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Le MCP et les compétences en une seule installation
  - /guides/setup: Créez d’abord un compte
---

Runway Dev permet à un agent de codage d’utiliser votre compte du [portail développeur](/console/keys) depuis l’éditeur : rechercher des tâches, gérer des Model Routers et lire la documentation, sans copier de clé API dans `mcp.json`.

> [!NOTE] Installez le plugin si possible
> Le [plugin Runway Dev](/guides/plugin) inclut déjà le MCP Runway Dev, ainsi que des skills qui montrent à votre agent comment utiliser l’API. Dans Codex, Cursor, Grok Bot ou Claude Code, installez plutôt le plugin et ignorez les étapes de cette page.

Il est distinct du MCP de génération, [mcp.runwayml.com](https://mcp.runwayml.com), qui crée des médias dans le chat.

> [!NOTE] Astuce
> Il vous faut un compte Runway Dev avant de vous connecter. [Créez-en un](/guides/setup) si ce n’est pas déjà fait.

L’URL du serveur est la même dans tous les clients, sauf Claude :

::sample connect-the-mcp-server--server-address

Claude Desktop et Claude Code se connectent à `https://dev.runwayml.com/mcp/claude`, qui ne permet pas de créer de personnages. Créez-les dans votre compte Runway Dev.

Les applications affichent le serveur sous le nom **Runway Dev**. Les identifiants de serveur en CLI ne peuvent pas contenir d’espaces ; les commandes ci-dessous utilisent donc `runway-dev-mcp`.

> [!WARNING] Attention
> Effectuez vous-même l’authentification OAuth dans votre navigateur habituel. Ne demandez pas à un agent d’automatiser la connexion ou l’approbation.

## Cursor {#cursor}

Collez ceci dans `~/.cursor/mcp.json` (ou `.cursor/mcp.json` dans un projet), puis redémarrez Cursor :

::sample connect-the-mcp-server--cursor

Ouvrez ensuite **Settings → MCP**, repérez **Runway Dev** et connectez-vous. Approuvez l’accès dans le navigateur lorsque vous y êtes invité.

> [!NOTE] Remarque
> Si une entrée Runway Dev existante contient un `auth.CLIENT_ID`, supprimez son bloc `auth`, redémarrez Cursor et reconnectez-vous. Effectuez vous-même la connexion dans votre navigateur habituel.

## Claude Desktop {#claude-desktop}

Claude Desktop utilise les mêmes connecteurs personnalisés que Claude.ai. Un clic ouvre **Add custom connector**, avec le nom et l’URL déjà remplis.

[Ajouter Runway Dev à Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Runway%20Dev&connectorUrl=https%3A%2F%2Fdev.runwayml.com%2Fmcp%2Fclaude)

## Claude Code {#claude-code}

Claude Code n’utilise pas les connecteurs de Claude Desktop. Ajoutez le serveur depuis un terminal :

::sample connect-the-mcp-server--claude-code

Dans une session, exécutez `/mcp`, sélectionnez **runway-dev-mcp** et authentifiez-vous.

Si Claude Code affiche **Needs authentication** :

1. Exécutez `/mcp`.
2. Sélectionnez **runway-dev-mcp**.
3. Terminez l’authentification dans votre navigateur habituel.
4. Réessayez l’outil MCP dans la même session Claude Code.
5. Ne demandez une nouvelle session que si les outils authentifiés restent indisponibles.

Avec Claude Code 2.1.186 ou une version plus récente, vous pouvez aussi lancer l’authentification depuis un terminal :

```sh Terminal
claude mcp login runway-dev-mcp
```

Claude Code 2.1.191 et les versions plus récentes prennent en charge `--no-browser`. Cette option affiche une URL d’autorisation au lieu d’ouvrir un navigateur local :

::sample connect-the-mcp-server--claude-code-without-a-browser

## Codex {#codex}

Ajoutez et authentifiez le serveur depuis la CLI de Codex :

::sample connect-the-mcp-server--codex

Ou ajoutez la même URL dans `~/.codex/config.toml` :

::sample connect-the-mcp-server--codex-config-toml

Exécutez ensuite `codex mcp login runway-dev-mcp` pour terminer la connexion dans le navigateur.

## Une fois connecté {#after-you-connect}

Demandez à l’agent d’appeler `whoami`. L’adresse e-mail de votre portail développeur doit s’afficher. En cas d’échec, authentifiez-vous en suivant les étapes du client ci-dessus et réessayez dans la même session.

Ne placez pas de clé API dans la configuration MCP. Les clés restent dans le portail développeur, où vous pouvez les renouveler.
