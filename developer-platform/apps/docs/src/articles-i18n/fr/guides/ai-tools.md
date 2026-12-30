---
title: Développer avec des outils d’IA
summary: Donnez la documentation à jour à votre agent de code pour qu’il écrive des requêtes qui fonctionnent.
type: guide
updated: 2026-12-30
related:
  - /guides/plugin: Une seule installation pour Codex, Cursor, Grok Bot et Claude Code
  - /guides/mcp: Connectez un agent à votre compte
---

## Choisir comment se connecter {#choose-how-to-connect}

| | |
| --- | --- |
| [Plugin](/guides/plugin) | Le démarrage le plus rapide. Il connecte votre compte et apprend à l’agent à utiliser l’API. |
| [MCP](/guides/mcp) | Pour un agent qui n’accepte pas les plugins. Il connecte seulement votre compte. |
| [llms.txt](/llms.txt) | Pour un assistant qui ne peut que lire. Il liste toutes les pages en texte brut. |

## Donner une seule page à un assistant {#give-an-assistant-one-page}

Chaque page a un bouton **Copier pour les LLM**, qui copie la page en Markdown avec ses exemples. Vous pouvez aussi ajouter `.md` à l’adresse d’une page, comme dans `/guides/quickstart.md`.

## Bien formuler sa demande {#ask-for-the-right-thing}

Indiquez le modèle, le point de terminaison et le langage que vous utilisez. Par exemple :

- « Ajoute la conversion d’image en vidéo à cette application Next.js avec Gen-4.5. Lis la clé dans `RUNWAYML_API_SECRET` sur le serveur. »
- « Cette tâche a échoué avec `ASSET.INVALID`. Vérifie que l’image envoyée respecte les limites d’entrée. »
- « Compare le prix de dix clips de cinq secondes avec Gen-4.5 et Seedance 2.5. »

## Protéger votre clé {#keep-your-key-safe}

Ne collez jamais une clé dans un chat, un plugin ou un réglage MCP. Votre application la lit dans `RUNWAYML_API_SECRET` sur votre serveur. Le plugin et le MCP se connectent plutôt par votre navigateur.
