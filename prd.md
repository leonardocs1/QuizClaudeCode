# PRD — Quiz Claude Code (Verdadeiro ou Falso)

## 1. Visão Geral

Aplicação web de quiz no formato **Verdadeiro ou Falso** sobre o **Claude Code**, cobrindo desde conceitos de negócio (o que é, para quem serve) até tópicos técnicos avançados (hooks, MCP, subagents, SDK). O projeto é um **portfólio pessoal**, servindo como vitrine de habilidades técnicas (Next.js + Supabase) e de domínio sobre a ferramenta Claude Code.

## 2. Objetivos de Negócio

- Demonstrar competência técnica em desenvolvimento full-stack moderno (Next.js + Supabase) para portfólio.
- Criar uma experiência lúdica e polida que sirva de "cartão de visitas" para recrutadores/comunidade.
- Ensinar/reforçar conceitos de Claude Code de forma progressiva e envolvente.

## 3. Público-Alvo

- Desenvolvedores curiosos sobre Claude Code (iniciantes a avançados).
- Recrutadores/avaliadores técnicos analisando o portfólio do autor.
- Comunidade de devs que já usa Claude Code e quer testar conhecimento.

## 4. Proposta de Valor

Um quiz rápido, visualmente atrativo (estilo game moderno) e mobile-first, que leva o jogador por uma trilha de dificuldade crescente, com feedback educativo (explicação) a cada resposta — sem precisar criar conta.

## 5. Escopo do MVP

### Funcionalidades incluídas

- Quiz de **Verdadeiro ou Falso**, sem necessidade de login (jogo anônimo).
- **~30 perguntas** organizadas em **progressão sequencial por nível**: Iniciante → Intermediário → Avançado (10 perguntas por nível).
- **Timer por pergunta** (ex.: 15s). Tempo esgotado = resposta incorreta automática.
- **Sistema de vidas**: 3 erros encerram o quiz antecipadamente, levando à tela de resultado.
- **Streak (sequência de acertos)**: contabilizado e usado para bônus de pontuação/feedback visual.
- **Pontuação**: pontos base por acerto + bônus por velocidade de resposta + bônus por streak.
- **Explicação pós-resposta**: após cada pergunta, mostrar se era V ou F e um breve texto explicando o porquê.
- **Tela de resultado final**: acertos/erros, pontuação total, nível alcançado, opção de jogar novamente.
- **Design mobile-first**, responsivo, com identidade visual de "game moderno" (cores vibrantes, animações leves, feedback visual imediato de acerto/erro).

### Fora de Escopo (v2+)

- Autenticação de usuário (login simples ou social via Supabase Auth).
- Leaderboard/ranking comparando jogadores.
- Painel administrativo para CRUD de perguntas via UI.
- Banco de perguntas maior (100+) com sorteio anti-repetição.
- Compartilhamento social do resultado.

## 6. Estrutura de Conteúdo

Progressão sequencial única (não há seleção de categoria pelo usuário), mas cada pergunta é internamente marcada com uma **categoria** para fins de organização/curadoria:

| Nível | Categorias cobertas | Qtd. sugerida |
|---|---|---|
| Iniciante | Conceitos e negócio (o que é, para quem serve, planos, casos de uso) | 10 |
| Intermediário | CLI e workflow do dia a dia (comandos, permission modes, CLAUDE.md, git integration) | 10 |
| Avançado | Extensibilidade (Hooks, MCP, Skills, Subagents) e Claude Agent SDK/API | 10 |

> ⚠️ As perguntas de exemplo na seção 12 são rascunhos para orientar o tom/formato. Antes de publicar, **validar tecnicamente cada afirmação** contra a documentação oficial mais recente do Claude Code, pois funcionalidades evoluem rápido.

## 7. Regras de Gamificação (detalhamento)

- **Pontuação base:** ex. 100 pontos por acerto.
- **Bônus de velocidade:** pontos extras proporcionais ao tempo restante quando o jogador responde corretamente.
- **Bônus de streak:** multiplicador crescente a cada acerto consecutivo (reseta ao errar).
- **Vidas:** jogador começa com 3 vidas; cada erro (ou tempo esgotado) consome 1 vida; ao zerar, o quiz termina e vai para a tela de resultado.
- **Feedback imediato:** ao responder, mostrar visualmente (cor/ícone) se acertou ou errou, seguido da explicação, antes de avançar para a próxima pergunta.
- **Progressão por nível:** só avança para o próximo nível após concluir todas as perguntas do nível atual (ou esgotar as vidas antes).

## 8. Fluxo de Usuário (MVP)

1. **Tela inicial**: título, breve descrição do quiz, botão "Jogar".
2. **Tela de pergunta**: enunciado (afirmação), timer visível, botões "Verdadeiro" / "Falso", indicador de vidas restantes, indicador de streak/pontuação atual.
3. **Feedback da resposta**: acerto/erro + explicação + botão "Próxima".
4. **Transição de nível**: tela curta indicando avanço de nível (ex. "Nível Intermediário desbloqueado!").
5. **Fim de jogo** (vidas zeradas ou 30 perguntas concluídas): tela de resultado com pontuação total, acertos/erros, nível alcançado, botão "Jogar novamente".

## 9. Requisitos Técnicos

### 9.1 Stack

- **Frontend/Framework:** Next.js (App Router) + TypeScript.
- **Estilização:** Tailwind CSS (recomendado para agilidade e consistência visual do estilo "game moderno").
- **Backend de dados:** Supabase (Postgres) — armazenamento das perguntas via API/SDK do Supabase.
- **Hospedagem:** Vercel.
- **Sem autenticação** no MVP (Supabase usado apenas como fonte de conteúdo, não para contas de usuário).

### 9.2 Modelo de Dados (Supabase)

Tabela `questions`:

| Coluna | Tipo | Descrição |
|---|---|---|
| `id` | uuid (PK) | Identificador único |
| `statement` | text | Enunciado da afirmação (V ou F) |
| `is_true` | boolean | Resposta correta |
| `level` | text/enum (`iniciante`, `intermediario`, `avancado`) | Nível de dificuldade |
| `category` | text | Categoria temática (ex.: `conceitos`, `cli`, `hooks`, `mcp`, `sdk`) |
| `explanation` | text | Explicação exibida após a resposta |
| `order_index` | int | Ordem de exibição dentro do nível (opcional, para progressão determinística) |
| `created_at` | timestamp | Data de criação |

> Leitura pública (somente SELECT) via Supabase, sem necessidade de RLS complexa já que não há dados de usuário no MVP. Considerar Row Level Security básica para impedir escrita anônima.

### 9.3 Arquitetura sugerida

- Next.js App Router com Server Components para buscar as perguntas do Supabase no carregamento inicial do quiz (ou de cada nível).
- Estado do jogo (pontuação, vidas, streak, pergunta atual, timer) gerenciado em Client Component (React state/hooks) — não precisa persistir no backend no MVP.
- Estrutura de pastas sugerida:
  ```
  /app
    /page.tsx                → tela inicial
    /quiz/page.tsx            → tela de jogo (client component)
    /resultado/page.tsx       → tela de resultado (ou renderizada como estado dentro do quiz)
  /components
    QuestionCard.tsx
    Timer.tsx
    LivesIndicator.tsx
    ScoreBoard.tsx
    FeedbackPanel.tsx
  /lib
    supabaseClient.ts
    quizLogic.ts               → regras de pontuação, streak, progressão
  /types
    question.ts
  ```

### 9.4 Responsividade

- Abordagem **mobile-first**: layout, tipografia e áreas de toque (botões V/F) dimensionados primeiro para telas pequenas, depois adaptados para desktop (breakpoints do Tailwind).

## 10. Design/UI

- Estilo **game moderno**: cores vibrantes, transições/animações leves (ex. Framer Motion opcional) ao responder, ícones e microinterações de feedback (confete/shake em acerto/erro).
- Indicadores sempre visíveis durante o jogo: vidas (corações), pontuação, streak atual, barra/contador de progresso do nível.
- Tela de resultado com resumo visual (gráfico simples de acertos x erros, badge de nível alcançado).

## 11. Critérios de Aceite (Definition of Done — MVP)

- [ ] Usuário consegue jogar do início ao fim sem login.
- [ ] 30 perguntas cadastradas no Supabase, cobrindo os 3 níveis conforme tabela da seção 6.
- [ ] Timer funcional por pergunta, com tempo esgotado contando como erro.
- [ ] Sistema de vidas encerra o jogo corretamente ao zerar.
- [ ] Streak e pontuação calculados e exibidos corretamente.
- [ ] Explicação exibida após cada resposta.
- [ ] Progressão sequencial entre níveis funcionando (Iniciante → Intermediário → Avançado).
- [ ] Tela de resultado final com opção de jogar novamente.
- [ ] Layout responsivo, testado em mobile e desktop.
- [ ] Deploy funcional na Vercel.

## 12. Exemplos de Perguntas (rascunho/seed — validar antes de publicar)

**Iniciante — Conceitos e negócio**
1. Claude Code é uma ferramenta de linha de comando (CLI) desenvolvida pela Anthropic para auxiliar em tarefas de engenharia de software. — **Verdadeiro**
2. O arquivo `CLAUDE.md` é usado para fornecer contexto e instruções persistentes ao Claude Code sobre um projeto. — **Verdadeiro**
3. Claude Code só pode ser usado dentro do navegador; não existe versão de terminal. — **Falso**
4. O comando `/help` dentro do Claude Code exibe informações de ajuda sobre o uso da ferramenta. — **Verdadeiro**

**Intermediário — CLI e workflow**
5. Os "permission modes" do Claude Code controlam quais ações (como editar arquivos ou rodar comandos) podem ser executadas sem confirmação do usuário. — **Verdadeiro**
6. Por padrão, o Claude Code executa `git push --force` sem pedir confirmação. — **Falso**
7. É possível criar slash commands personalizados para automatizar fluxos de trabalho recorrentes. — **Verdadeiro**
8. O Claude Code não oferece nenhuma integração com IDEs como VS Code ou JetBrains. — **Falso**

**Avançado — Extensibilidade e SDK**
9. MCP (Model Context Protocol) permite ao Claude Code se conectar a servidores externos para obter ferramentas e contexto adicionais. — **Verdadeiro**
10. Subagents no Claude Code são instâncias especializadas que podem ser invocadas para tarefas específicas, como exploração de código. — **Verdadeiro**
11. Hooks do Claude Code só podem ser escritos em Python. — **Falso**
12. O Claude Agent SDK permite construir agentes customizados fora do terminal do Claude Code, reaproveitando capacidades semelhantes às da ferramenta. — **Verdadeiro**

## 13. Métricas de Sucesso (qualitativas, projeto de portfólio)

- Quiz completável do início ao fim sem bugs em desktop e mobile.
- Feedback positivo qualitativo de pessoas que testarem (clareza das perguntas, fluidez da experiência).
- Código organizado e documentado o suficiente para ser apresentado como amostra de portfólio.

## 14. Roadmap Futuro (pós-MVP)

- Autenticação (Supabase Auth) + histórico de partidas por usuário.
- Leaderboard global/semanal.
- Painel admin para gerenciar perguntas sem editar banco diretamente.
- Expansão do banco de perguntas (100+) com sorteio aleatório sem repetição.
- Compartilhamento de resultado em redes sociais.
- Seleção de categoria/nível pelo usuário (modo livre) além da trilha progressiva.
