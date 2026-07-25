import type { Question } from "@/types/question";

/**
 * Full ~30-question set for the quiz, researched and validated against
 * current Claude Code documentation (code.claude.com / platform.claude.com)
 * rather than copied from prd.md §12's unvalidated drafts. Numbers/versions
 * likely to go stale quickly (exact pricing, exact hook-event counts,
 * runtime version minimums) were deliberately avoided in favor of stable,
 * conceptually verifiable claims.
 */
export const mockQuestions: Question[] = [
  // Nível Iniciante — Conceitos e negócio
  {
    id: "iniciante-1",
    statement:
      "Claude Code é uma ferramenta de linha de comando (CLI) desenvolvida pela Anthropic para auxiliar em tarefas de engenharia de software.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "Claude Code é a ferramenta oficial de CLI da Anthropic, criada para tarefas de engenharia de software como ler código, editar arquivos e executar comandos no terminal.",
    orderIndex: 1,
  },
  {
    id: "iniciante-2",
    statement:
      "O arquivo CLAUDE.md é usado para fornecer contexto e instruções persistentes ao Claude Code sobre um projeto.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "O CLAUDE.md guarda instruções, convenções e contexto do projeto que o Claude Code lê automaticamente em cada sessão, evitando repetir as mesmas orientações.",
    orderIndex: 2,
  },
  {
    id: "iniciante-3",
    statement:
      "Claude Code só pode ser usado dentro do navegador; não existe versão de terminal.",
    isTrue: false,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "É o contrário: Claude Code nasceu como ferramenta de terminal e hoje também está disponível como app desktop, extensões de IDE (VS Code, JetBrains) e na web — mas o terminal continua sendo sua base.",
    orderIndex: 3,
  },
  {
    id: "iniciante-4",
    statement:
      "O comando /help dentro do Claude Code exibe informações de ajuda sobre o uso da ferramenta.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "/help é um slash command padrão que lista comandos disponíveis e orientações rápidas de uso dentro da própria sessão do Claude Code.",
    orderIndex: 4,
  },
  {
    id: "iniciante-5",
    statement:
      "Claude Code pode ser usado de várias formas: no terminal, em apps desktop, na web (claude.ai/code) e via extensões de IDE.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "Claude Code hoje tem múltiplas superfícies de uso — CLI, aplicativo desktop, versão web e integrações com IDEs como VS Code e JetBrains — todas conectadas à mesma conta.",
    orderIndex: 5,
  },
  {
    id: "iniciante-6",
    statement:
      "Claude Code pode ser usado totalmente de graça, sem nenhum plano pago ou créditos de API.",
    isTrue: false,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "Não existe um uso gratuito permanente do Claude Code: é necessário um plano pago da Anthropic (ex.: Pro, Max, Team) ou créditos de API para utilizá-lo.",
    orderIndex: 6,
  },
  {
    id: "iniciante-7",
    statement:
      "Claude Code é voltado principalmente para desenvolvedores e equipes de engenharia, ajudando em tarefas como escrever, revisar e depurar código.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "O público-alvo principal do Claude Code são desenvolvedores individuais e times de engenharia que querem acelerar tarefas do dia a dia de desenvolvimento de software.",
    orderIndex: 7,
  },
  {
    id: "iniciante-8",
    statement:
      "Claude Code e a API da Claude (Claude API) são exatamente o mesmo produto, com as mesmas funcionalidades.",
    isTrue: false,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "São produtos distintos: a API da Claude é uma interface programática de baixo nível para integrar o modelo em aplicações próprias, enquanto o Claude Code é uma ferramenta agentic pronta, com CLI, ferramentas embutidas e fluxo de trabalho já montado.",
    orderIndex: 8,
  },
  {
    id: "iniciante-9",
    statement:
      "Claude Code funciona com praticamente qualquer linguagem de programação, já que suas ferramentas de leitura e edição de arquivos não dependem de uma linguagem específica.",
    isTrue: true,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "As ferramentas centrais do Claude Code (ler, editar, buscar em arquivos, rodar comandos) são agnósticas de linguagem, então ele pode ser usado em projetos de praticamente qualquer stack.",
    orderIndex: 9,
  },
  {
    id: "iniciante-10",
    statement:
      "Claude Code funciona totalmente offline, sem exigir conexão com a internet.",
    isTrue: false,
    level: "iniciante",
    category: "conceitos",
    explanation:
      "Claude Code depende de conexão com a internet para se comunicar com os modelos da Anthropic; sem conectividade, ele não consegue processar solicitações.",
    orderIndex: 10,
  },

  // Nível Intermediário — CLI e workflow
  {
    id: "intermediario-1",
    statement:
      "Os \"permission modes\" do Claude Code controlam quais ações (como editar arquivos ou rodar comandos) podem ser executadas sem confirmação do usuário.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "Os modos de permissão definem o quão autônomo o Claude Code pode ser — desde pedir confirmação para cada ação até executar mudanças automaticamente dentro de limites configurados.",
    orderIndex: 1,
  },
  {
    id: "intermediario-2",
    statement:
      "Por padrão, o Claude Code executa git push --force sem pedir confirmação.",
    isTrue: false,
    level: "intermediario",
    category: "cli",
    explanation:
      "Ações destrutivas ou difíceis de reverter, como um force push, normalmente exigem confirmação explícita do usuário por padrão, como proteção contra perda acidental de trabalho.",
    orderIndex: 2,
  },
  {
    id: "intermediario-3",
    statement:
      "É possível criar slash commands personalizados para automatizar fluxos de trabalho recorrentes.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "Slash commands customizados podem ser definidos em arquivos de projeto para reaproveitar prompts e fluxos de trabalho usados com frequência, sem redigitá-los toda vez.",
    orderIndex: 3,
  },
  {
    id: "intermediario-4",
    statement:
      "O Claude Code não oferece nenhuma integração com IDEs como VS Code ou JetBrains.",
    isTrue: false,
    level: "intermediario",
    category: "cli",
    explanation:
      "O Claude Code tem extensões oficiais para VS Code e para IDEs da JetBrains (como IntelliJ, PyCharm e WebStorm), permitindo usá-lo direto do editor.",
    orderIndex: 4,
  },
  {
    id: "intermediario-5",
    statement:
      "O arquivo CLAUDE.md funciona como um mecanismo de enforcement, bloqueando automaticamente qualquer ação não permitida.",
    isTrue: false,
    level: "intermediario",
    category: "cli",
    explanation:
      "CLAUDE.md fornece contexto e orientações, mas não é enforcement: para de fato bloquear ações é preciso usar regras de permissão ou hooks — o CLAUDE.md sozinho não impede nada.",
    orderIndex: 5,
  },
  {
    id: "intermediario-6",
    statement:
      "É possível configurar, via settings.json, uma lista de comandos pré-aprovados para reduzir a necessidade de confirmar permissões repetidamente.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "O arquivo settings.json permite definir regras de permissão e comandos permitidos antecipadamente, diminuindo prompts repetitivos de confirmação durante o uso do dia a dia.",
    orderIndex: 6,
  },
  {
    id: "intermediario-7",
    statement:
      "O Claude Code possui um \"modo de planejamento\" (plan mode), no qual o assistente apresenta um plano antes de executar mudanças no código.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "No plan mode, o Claude Code explora o problema e propõe um plano de implementação para aprovação do usuário antes de efetivamente alterar arquivos ou rodar comandos.",
    orderIndex: 7,
  },
  {
    id: "intermediario-8",
    statement:
      "É possível referenciar um arquivo específico do projeto em uma mensagem usando a sintaxe @nome-do-arquivo.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "A sintaxe de @-mention permite apontar diretamente para um arquivo (ou pasta) do projeto dentro da mensagem, ajudando o Claude Code a focar no contexto certo.",
    orderIndex: 8,
  },
  {
    id: "intermediario-9",
    statement:
      "O Claude Code não guarda nenhum histórico entre sessões; cada conversa começa sempre do zero, sem qualquer memória do projeto.",
    isTrue: false,
    level: "intermediario",
    category: "cli",
    explanation:
      "Isso é falso: recursos como o CLAUDE.md, memórias automáticas e a possibilidade de retomar sessões anteriores fazem com que o contexto do projeto persista entre conversas.",
    orderIndex: 9,
  },
  {
    id: "intermediario-10",
    statement:
      "Por padrão, o Claude Code pede confirmação do usuário antes de executar ações potencialmente destrutivas, como apagar arquivos ou sobrescrever alterações não commitadas.",
    isTrue: true,
    level: "intermediario",
    category: "cli",
    explanation:
      "Ações de alto risco e difícil reversão são tratadas com cautela por padrão: o Claude Code pede confirmação antes de executá-las, em vez de agir silenciosamente.",
    orderIndex: 10,
  },

  // Nível Avançado — Extensibilidade e SDK
  {
    id: "avancado-1",
    statement:
      "MCP (Model Context Protocol) permite ao Claude Code se conectar a servidores externos para obter ferramentas e contexto adicionais.",
    isTrue: true,
    level: "avancado",
    category: "mcp",
    explanation:
      "MCP é um protocolo aberto que conecta o Claude Code a servidores externos, dando acesso a ferramentas, dados e integrações que vão além do que está embutido na ferramenta.",
    orderIndex: 1,
  },
  {
    id: "avancado-2",
    statement:
      "Subagents no Claude Code são instâncias especializadas que podem ser invocadas para tarefas específicas, como exploração de código.",
    isTrue: true,
    level: "avancado",
    category: "subagents",
    explanation:
      "Subagents são assistentes especializados com seu próprio contexto, acionados para tarefas pontuais (como buscar código ou revisar um diff) e que devolvem um resumo à conversa principal.",
    orderIndex: 2,
  },
  {
    id: "avancado-3",
    statement: "Hooks do Claude Code só podem ser escritos em Python.",
    isTrue: false,
    level: "avancado",
    category: "hooks",
    explanation:
      "Hooks são comandos configurados para rodar em eventos específicos do ciclo de vida da sessão e podem ser escritos em qualquer linguagem executável via shell, não apenas em Python.",
    orderIndex: 3,
  },
  {
    id: "avancado-4",
    statement:
      "O Claude Agent SDK permite construir agentes customizados fora do terminal do Claude Code, reaproveitando capacidades semelhantes às da ferramenta.",
    isTrue: true,
    level: "avancado",
    category: "sdk",
    explanation:
      "O Claude Agent SDK expõe, como biblioteca, boa parte do que roda por trás do Claude Code (loop do agente, ferramentas, hooks, subagents), permitindo montar agentes próprios fora do CLI.",
    orderIndex: 4,
  },
  {
    id: "avancado-5",
    statement:
      "Um hook do tipo PreToolUse pode interceptar e bloquear o uso de uma ferramenta antes mesmo do prompt de permissão aparecer para o usuário.",
    isTrue: true,
    level: "avancado",
    category: "hooks",
    explanation:
      "O hook PreToolUse roda antes da checagem de permissões, então consegue avaliar e bloquear uma chamada de ferramenta antes que o usuário sequer veja um pedido de confirmação.",
    orderIndex: 5,
  },
  {
    id: "avancado-6",
    statement:
      "O MCP permite conectar o Claude Code a um número fixo de exatamente 10 serviços externos.",
    isTrue: false,
    level: "avancado",
    category: "mcp",
    explanation:
      "Não existe esse limite fixo: o MCP é um protocolo aberto e o número de servidores conectáveis depende apenas da configuração do usuário, podendo ser muitos mais que 10.",
    orderIndex: 6,
  },
  {
    id: "avancado-7",
    statement:
      "Skills no Claude Code são carregadas sob demanda, apenas quando relevantes ou explicitamente invocadas, em vez de ocupar contexto o tempo todo.",
    isTrue: true,
    level: "avancado",
    category: "skills",
    explanation:
      "Diferente do CLAUDE.md (sempre carregado), Skills são pacotes de instruções que só entram no contexto quando o Claude Code decide que são relevantes para a tarefa, economizando tokens.",
    orderIndex: 7,
  },
  {
    id: "avancado-8",
    statement:
      "Cada subagent compartilha exatamente a mesma janela de contexto da conversa principal, sem nenhum isolamento próprio.",
    isTrue: false,
    level: "avancado",
    category: "subagents",
    explanation:
      "É o oposto: subagents rodam com sua própria janela de contexto, isolada da conversa principal, e só devolvem um resumo do resultado — isso é justamente o que evita poluir o contexto principal.",
    orderIndex: 8,
  },
  {
    id: "avancado-9",
    statement:
      "Claude Managed Agents é uma opção em que a própria Anthropic hospeda e executa o agente em um sandbox gerenciado, diferente de rodar o Agent SDK na própria infraestrutura.",
    isTrue: true,
    level: "avancado",
    category: "sdk",
    explanation:
      "Managed Agents é o modelo hospedado pela Anthropic (sandbox e execução geridos por eles), enquanto o Claude Agent SDK é uma biblioteca que você mesmo hospeda e opera na sua infraestrutura.",
    orderIndex: 9,
  },
  {
    id: "avancado-10",
    statement:
      "Servidores MCP só podem fornecer ferramentas (tools) ao Claude Code; não é possível expor dados de contexto (resources) ou prompts sugeridos.",
    isTrue: false,
    level: "avancado",
    category: "mcp",
    explanation:
      "O MCP vai além de ferramentas: servidores MCP também podem expor resources (dados/contexto) e prompts (sugestões prontas), não apenas tools.",
    orderIndex: 10,
  },
];
