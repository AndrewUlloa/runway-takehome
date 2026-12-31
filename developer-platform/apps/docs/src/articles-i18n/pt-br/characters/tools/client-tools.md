---
title: Ferramentas de cliente
summary: Chamadas de ferramentas sem retorno que controlam a UI: modais, sobreposições, navegação e ações de página prontas.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Quando o personagem precisa de uma resposta
  - /characters/tools/best-practices: Escreva uma boa descrição
---

Permita que o personagem execute ações e controle a interface da sua aplicação: abrir modais, atualizar o estado, navegar entre páginas e muito mais. Ótimo para painéis de informação, quizzes, destaques, estado de jogo ou qualquer efeito local que não precise passar pelo servidor.

Ao contrário das [ferramentas de servidor](/characters/tools/server-tools), as de cliente são executadas inteiramente no navegador e não devolvem resultados à conversa. Se o personagem precisar falar com base em dados do seu servidor, use [ferramentas de servidor](/characters/tools/server-tools).

## Guia {#guide}

### 1. Defina as ferramentas {#1-define-your-tools}

Use `clientTool` de `@runwayml/avatars-react/api` para definir ferramentas. Cada uma precisa de nome, descrição e um [Standard Schema](https://standardschema.dev/) (como Zod) para os argumentos.

::sample let-a-character-act-on-the-page--lib-tools-ts

Quando você passa um esquema, `useClientEvent` valida os argumentos recebidos em tempo de execução: eventos malformados são descartados em vez de quebrar a UI.

### 2. Passe as ferramentas ao criar a sessão {#2-pass-tools-at-session-creation}

No servidor, passe o array de ferramentas ao criar a sessão:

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

### 3. Trate os eventos no cliente {#3-handle-events-on-the-client}

Dentro de um `AvatarCall`, `AvatarProvider` ou `AvatarSession`, use hooks para tratar as chamadas de ferramentas.

**Uma ferramenta** — `useClientEvent` recebe a definição da ferramenta e um callback:

**Todas as ferramentas** — `useClientEvents` executa um callback a cada chamada de ferramenta:

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

### 4. Teste {#4-test-it}

Inicie uma conversa e diga algo como "Fale mais sobre o plano premium". Um modal com os detalhes do plano deve aparecer enquanto o personagem continua falando.

## Ações de página {#page-actions}

O SDK inclui ferramentas prontas para o personagem interagir com a página: clicar em botões, rolar até seções e destacar elementos. Não é preciso definir ferramentas próprias.

### Configuração do servidor {#server-setup}

Importe `pageActionTools` e passe-as ao criar a sessão:

::sample let-a-character-act-on-the-page--lib-create-session-ts

Combine com as suas próprias ferramentas espalhando os dois arrays:

```ts TypeScript
import { pageActionTools } from '@runwayml/avatars-react/api';
import { tools as clientEventTools } from '@/lib/tools';

tools: [...pageActionTools, ...clientEventTools],
```

### Configuração do cliente {#client-setup}

Adicione o componente `PageActions` dentro do `AvatarCall`:

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

Agora o personagem pode se referir a elementos pelo `id` ou por um atributo `data-avatar-target`:

::sample let-a-character-act-on-the-page--page-targets-html

### Ações disponíveis {#available-actions}

| Ação | O que faz |
| - | - |
| `click` | Chama `.click()` no elemento de destino |
| `scroll_to` | Rola suavemente até o destino ficar visível |
| `highlight` | Pulsa um contorno em volta do destino e depois o remove |

Sobre estilos, configuração e uso avançado, veja a [documentação de `PageActions`](https://github.com/runwayml/avatars-sdk-react#pageactions) no repositório do SDK.

## Próximos passos {#next-steps}

- [Ferramentas de servidor](/characters/tools/server-tools): ferramentas executadas no seu servidor cujos resultados voltam para a conversa.
- [Boas práticas](/characters/tools/best-practices): esquemas de parâmetros, limites e dicas de prompt para chamadas de ferramentas confiáveis.
- [Exemplo: eventos de cliente](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events): crie um jogo de quiz com ferramentas de eventos de cliente.
- [Referência do SDK](https://github.com/runwayml/avatars-sdk-react): documentação completa do SDK sobre eventos de ferramentas e hooks.
