---
title: Níveis de uso e limites da API
summary: Entenda os níveis de uso e os limites de taxa do Runway Dev: cotas de solicitações, opções de escala e benefícios de cada nível.
type: reference
updated: 2026-12-30
related:
  - /guides/limits: O que fazer ao atingir um limite
  - /usage/autobilling: Como o limite de gastos afeta os pagamentos automáticos
  - /guides/enterprise: Vá além do nível mais alto
---

Para proteger a API contra abusos e garantir acesso justo aos modelos, há limites para o número de gerações que você pode criar. [Crie uma conta](/sign-up) para começar.

## Níveis de uso {#usage-tiers}

Cada projeto no Runway Dev está sujeito a um conjunto de limites, definidos pelo nível. Os limites são por modelo e por projeto. No Nível 3, por exemplo, o projeto pode ter ao mesmo tempo 5 gerações simultâneas de Gen-4.5 e 5 de Veo 3.1.

A maioria dos modelos da mesma modalidade compartilha os mesmos limites de simultaneidade, definidos pelo nível e listados abaixo. Ruby, Enhance Frame Rate e os modelos de upscale Magnific têm uma tabela separada (com limites iguais entre si). O Eleven v4 usa os mesmos limites do Eleven v3. O Eleven v4 Turbo usa os mesmos limites do Eleven v4. O Eleven Music v2.5 usa os mesmos limites do Eleven v4. O ACE Music v1 usa os mesmos limites do Eleven Music v2.5. O Seedance 2.5 usa os limites de vídeo em todas as resoluções de saída. As solicitações em 480p, 720p, 1080p e 4K contam para os mesmos limites de simultaneidade e de gerações diárias do Seedance 2.5 no projeto; 4K não tem cota separada. O Seedance 2.6 usa os mesmos limites de vídeo do Seedance 2.5, contados separadamente para o Seedance 2.6. As solicitações em 720p, 1080p e 4K compartilham uma única cota.

O HappyWan Prime também usa os limites de vídeo. As solicitações 4K em SDR e HDR contam para os mesmos limites do HappyWan Prime no projeto que as de 480p, 720p e 1080p. Quando o projeto atinge o critério de gasto do próximo nível, a subida é aplicada automaticamente, sem período de espera.

| Nível | Nível 1 | Nível 2 | Nível 3 | Nível 4 | Nível 5 |
| --- | --- | --- | --- | --- | --- |
| Gasto mensal máximo | $100 | $500 | $2,000 | $20,000 | $100,000 |
| Como alcançar | Padrão | Imediatamente após US$ 50 em compras | Imediatamente após US$ 100 em compras | Imediatamente após US$ 1.000 em compras | Imediatamente após US$ 5.000 em compras |

**Limite de simultaneidade, por modelo**

| Tipo de modelo | Nível 1 | Nível 2 | Nível 3 | Nível 4 | Nível 5 |
| --- | --- | --- | --- | --- | --- |
| Vídeo | 1 | 3 | 5 | 10 | 20 |
| Imagem | 2 | 3 | 5 | 10 | 20 |
| Upscale (Ruby, Enhance Frame Rate, Magnific) | 2 | 3 | 5 | 10 | 20 |
| Áudio | 1 | 3 | 5 | 10 | 20 |
| Fala e música | 1 | 3 | 5 | 10 | 20 |
| 3D | 1 | 3 | 5 | 10 | 20 |

**Máximo de gerações diárias, por modelo**

| Tipo de modelo | Nível 1 | Nível 2 | Nível 3 | Nível 4 | Nível 5 |
| --- | --- | --- | --- | --- | --- |
| Vídeo | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Imagem | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Upscale (Ruby, Enhance Frame Rate, Magnific) | 200 | 1,000 | 2,000 | 10,000 | 30,000 |
| Áudio | 50 | 500 | 1,000 | 5,000 | 25,000 |
| Fala e música | 50 | 1,000 | 2,000 | 10,000 | 30,000 |
| 3D | 50 | 500 | 1,000 | 5,000 | 25,000 |

Para informações sobre níveis personalizados, limites maiores ou simultaneidade garantida, envie um pedido de exceção na página Usage, com a sessão iniciada no portal do desenvolvedor. Esses e outros benefícios fazem parte das [parcerias empresariais](/).

## Detalhes {#details}

### Limite de simultaneidade {#concurrency-limit}

É o número *máximo* de tarefas que a API permite executar ao mesmo tempo. Se você enviar mais tarefas do que esse limite, elas terão `status` `"THROTTLED"`, o que indica que foram armazenadas nos nossos servidores, mas ainda não entraram na fila de processamento. Essas tarefas entram na fila aproximadamente na ordem em que foram enviadas.

Todos os modelos de geração de vídeo compartilham os mesmos limites de simultaneidade, assim como todos os de geração de imagem. O Runway Characters tem os mesmos limites do Gen-4.5 e de outros modelos de vídeo. Ruby (`ruby`), Enhance Frame Rate (`enhance_frame_rate`) e os modelos de upscale Magnific têm entre si os mesmos limites de simultaneidade e diários; selecione-os na tabela acima para ver os valores por nível. O Eleven v4 (`eleven_v4`) usa os mesmos limites de simultaneidade e diários do Eleven v3. O Eleven v4 Turbo (`eleven_v4_turbo`) usa os mesmos limites do Eleven v4. O Eleven Music v2.5 (`eleven_music_v2_5`) usa os mesmos limites do Eleven v4. O Fish Audio S2.1 Pro (`fish_s2_1_pro`) e o Fish Audio Drama 3 (`fish_drama_3`) usam os mesmos limites do Eleven v4. O ACE Music v1 (`ace_music_v1`) usa os mesmos limites do Eleven Music v2.5. Para falar sobre simultaneidade personalizada, escreva para enterprise@runwayml.com.

Em casos raros, a simultaneidade pode ficar abaixo do máximo, dependendo da carga do sistema. Se tiver interesse em simultaneidade garantida (mínima), fale conosco pelo formulário de exceção de limites na página Usage do portal do desenvolvedor.

#### Exemplo de limite de simultaneidade {#concurrency-limit-example}

Para ajudar a entender como esses limites funcionam, veja um exemplo com valores aproximados.

Suponha que você queira gerar 200 vídeos com um limite de simultaneidade de 5:

1. Você pode enviar as 200 tarefas de vídeo ao mesmo tempo.
2. A Runway cuida da fila e as executa rapidamente, 5 por vez, na ordem de criação.
3. Os 5 primeiros vídeos terminam em 15 segundos, e a geração do 6º ao 10º começa. Eles terminam em mais 15 segundos.
4. Os 200 vídeos ficam prontos em até 10 minutos (15 segundos x 200 vídeos / simultaneidade de 5).

### Sem limite máximo de solicitações por minuto {#no-maximum-requests-per-minute-limit}

**Não há limite máximo de solicitações por minuto**, desde que você esteja dentro do máximo de gerações diárias.

Se você enviar mais gerações do que o limite de simultaneidade permite executar, a API coloca as solicitações excedentes na fila. Não é preciso adicionar controle de taxa à integração.

### Máximo de gerações diárias {#maximum-daily-generations}

É o número máximo de gerações que você pode criar em uma janela móvel de 24 horas. O limite é renovado continuamente, com base no momento de cada solicitação, e não em um horário diário fixo.

Se passar desse limite, a solicitação de criação de tarefa receberá a resposta `429 Too Many Requests`, indicando que a cota foi excedida.

### Gasto mensal máximo {#maximum-monthly-spend}

É o valor que o projeto pode gastar em créditos em um período de 30 dias. Não será possível comprar acima desse valor, e a cobrança automática limitará as recargas ao gasto mensal restante.
