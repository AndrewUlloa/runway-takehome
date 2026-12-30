---
title: Outils client
summary: Des appels d’outils sans retour qui pilotent votre interface : fenêtres modales, superpositions, navigation et actions de page prêtes à l’emploi.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Quand le personnage a besoin d’une réponse
  - /characters/tools/best-practices: Écrire une bonne description
---

Permettez à votre personnage de déclencher des actions et de piloter l’interface de votre application : ouvrir des fenêtres modales, modifier l’état, naviguer entre les pages, etc. Idéal pour des panneaux d’information, des quiz, des mises en évidence, l’état d’un jeu ou tout effet local qui ne nécessite pas d’aller-retour serveur.

Contrairement aux [outils serveur](/characters/tools/server-tools), les outils client s’exécutent entièrement dans le navigateur et ne renvoient pas de résultat à la conversation. Si le personnage doit s’appuyer sur des données de votre serveur, utilisez plutôt les [outils serveur](/characters/tools/server-tools).

## Guide {#guide}

### 1. Définir vos outils {#1-define-your-tools}

Utilisez `clientTool` de `@runwayml/avatars-react/api` pour définir des outils. Chacun a besoin d’un nom, d’une description et d’un [Standard Schema](https://standardschema.dev/) (comme Zod) pour ses arguments.

::sample let-a-character-act-on-the-page--lib-tools-ts

Avec un schéma, `useClientEvent` valide les arguments reçus à l’exécution : les événements mal formés sont ignorés au lieu de faire planter votre interface.

### 2. Transmettre les outils à la création de la session {#2-pass-tools-at-session-creation}

Sur votre serveur, transmettez le tableau d’outils lors de la création de la session :

```ts app/api/avatar/session/route.ts
// app/api/avatar/session/route.ts
import RunwayML from '@runwayml/sdk';
import { tools } from '@/lib/tools';

const client = new RunwayML();

export async function POST(request: Request) {
  const { avatarId } = await request.json();

  const { id: sessionId } = await client.realtimeSessions.create({
    model: 'gwm1_avatars',
    avatar: { type: 'custom', avatarId },
    tools,
  });

  // Poll and return credentials (see Building your integration)
  // ...
}
```

### 3. Gérer les événements côté client {#3-handle-events-on-the-client}

Dans un `AvatarCall`, un `AvatarProvider` ou une `AvatarSession`, utilisez des hooks pour traiter les appels d’outils.

**Un seul outil** — `useClientEvent` prend la définition d’un outil et un callback :

**Tous les outils** — `useClientEvents` exécute un callback à chaque appel d’outil :

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

### 4. Tester {#4-test-it}

Lancez une conversation et dites par exemple « Parle-moi de l’offre premium ». Une fenêtre avec les détails de l’offre doit apparaître pendant que le personnage continue de parler.

## Actions de page {#page-actions}

Le SDK inclut des outils prêts à l’emploi qui permettent au personnage d’interagir avec votre page : cliquer sur des boutons, faire défiler vers une section, mettre des éléments en évidence. Aucune définition d’outil n’est nécessaire.

### Configuration du serveur {#server-setup}

Importez `pageActionTools` et transmettez-les à la création de la session :

::sample let-a-character-act-on-the-page--lib-create-session-ts

Combinez-les avec vos propres outils en réunissant les deux tableaux :

```ts TypeScript
import { pageActionTools } from '@runwayml/avatars-react/api';
import { tools as clientEventTools } from '@/lib/tools';

tools: [...pageActionTools, ...clientEventTools],
```

### Configuration du client {#client-setup}

Ajoutez le composant `PageActions` dans votre `AvatarCall` :

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

Le personnage peut désormais désigner des éléments par leur `id` ou par un attribut `data-avatar-target` :

::sample let-a-character-act-on-the-page--page-targets-html

### Actions disponibles {#available-actions}

| Action | Ce qu’il fait |
| - | - |
| `click` | Appelle `.click()` sur l’élément cible |
| `scroll_to` | Fait défiler la page en douceur jusqu’à la cible |
| `highlight` | Fait clignoter un contour autour de la cible, puis le retire |

Pour le style, la configuration et les usages avancés, consultez la [documentation de `PageActions`](https://github.com/runwayml/avatars-sdk-react#pageactions) dans le dépôt du SDK.

## Étapes suivantes {#next-steps}

- [Outils serveur](/characters/tools/server-tools) : outils exécutés sur votre serveur, dont les résultats alimentent la conversation.
- [Bonnes pratiques](/characters/tools/best-practices) : schémas de paramètres, limites et conseils de prompt pour des appels d’outils fiables.
- [Exemple : événements client](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) : créez un jeu de quiz avec des outils d’événements client.
- [Référence du SDK](https://github.com/runwayml/avatars-sdk-react) : documentation complète du SDK sur les événements d’outils et les hooks.
