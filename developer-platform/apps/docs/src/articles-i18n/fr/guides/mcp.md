---
outdated: true
title: Connecter le MCP
summary: Laissez un agent de code consulter les tâches, gérer les routeurs et lire la documentation depuis votre éditeur.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Le MCP et les compétences en une seule installation
  - /guides/setup: Créez d’abord un compte
---

## Avant de commencer {#before-you-start}

Il vous faut un [compte Runway Dev](/guides/setup). Si vous utilisez Codex, Cursor, Grok Bot ou Claude Code, [installez plutôt le plugin](/guides/plugin). Il inclut cette connexion.

Ce MCP fonctionne avec votre compte développeur. Il est distinct de celui de mcp.runwayml.com, qui crée des images et des vidéos dans un chat.

## Adresse du serveur {#server-address}

Utilisez cette adresse dans tous les clients, sauf Claude.

::sample connect-the-mcp-server--server-address

Claude utilise `https://dev.runwayml.com/mcp/claude`. Cette version ne peut pas créer de Character : créez-le dans votre compte.

> [!INFO] Connectez-vous vous-même
> Chaque client ouvre votre navigateur pour que vous approuviez l’accès. Ne demandez pas à un agent de le faire et n’ajoutez pas de clé API aux réglages.

## Cursor {#cursor}

Ajoutez ceci à `~/.cursor/mcp.json`, ou à `.cursor/mcp.json` dans un seul projet. Redémarrez Cursor, ouvrez les réglages MCP et connectez Runway Dev.

::sample connect-the-mcp-server--cursor

Si une ancienne entrée contient un bloc `auth` avec un `CLIENT_ID`, supprimez ce bloc et reconnectez-vous.

## Claude Code {#claude-code}

Ajoutez le serveur, puis connectez-vous.

::sample connect-the-mcp-server--claude-code

La seconde commande demande la version 2.1.186 ou ultérieure. Avant celle-ci, lancez `/mcp` dans une session et choisissez `runway-dev-mcp`.

Sur une machine sans navigateur, la version 2.1.191 ou ultérieure peut afficher l’adresse de connexion.

::sample connect-the-mcp-server--claude-code-without-a-browser

Si vous voyez **Needs authentication**, lancez `/mcp`, choisissez le serveur et connectez-vous. Réessayez ensuite l’outil dans la même session.

## Application de bureau Claude {#claude-desktop-app}

Ouvrez les réglages des connecteurs et ajoutez un connecteur personnalisé nommé Runway Dev, avec l’adresse `https://dev.runwayml.com/mcp/claude`. Claude Code ne partage pas ces connecteurs.

## Codex {#codex}

::sample connect-the-mcp-server--codex

Vous pouvez aussi ajouter l’adresse à `~/.codex/config.toml`, puis lancer la commande de connexion.

::sample connect-the-mcp-server--codex-config-toml

## Vérifier la connexion {#check-the-connection}

Demandez à l’agent d’appeler `whoami`. Il doit répondre avec l’adresse e-mail de votre compte. Sinon, reconnectez-vous en suivant les étapes ci-dessus.
