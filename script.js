'use strict';

(() => {
  const STORAGE_THEME_KEY = 'ial025-theme';
  const STORAGE_FONT_KEY = 'ial025-font-size';

  /** @type {Array<{
   *   code: string,
   *   title: string,
   *   blockId: string,
   *   blockLabel: string,
   *   schedule: string,
   *   slides: number,
   *   milestone: string | null,
   *   pdf: string,
   *   summary: string,
   *   objectives: string[],
   *   topics: string[],
   *   labs: string[],
   *   keywords: string
   * }>} */
  const MODULES = [
    {
      code: 'ALGO_00',
      title: 'Ambientação, Arquitetura e Setup Profissional',
      blockId: 'bloco-1',
      blockLabel: 'Bloco I',
      schedule: 'Noite 01 · 4 h/a',
      slides: 24,
      milestone: null,
      pdf: 'materiais/ALGO_00.pdf',
      summary:
        'Transição Problema → Algoritmo → Programa, arquitetura CPython (Bytecode + PVM), organização C:\\dev, Python 3.13/3.14 no PATH, VS Code (Python, Pylance, Ruff), Git vs GitHub, .gitignore, git config --local e logout seguro às 22h00.',
      objectives: [
        'Compreender a cadeia Problema → Algoritmo → Programa e como o CPython executa código via Bytecode e PVM.',
        'Configurar Python 3.13/3.14 no PATH e preparar o VS Code com Python, Pylance e Ruff.',
        'Diferenciar Git e GitHub e operar repositórios com segurança em máquinas compartilhadas de laboratório.'
      ],
      topics: [
        'Problema → Algoritmo → Programa e arquitetura CPython (Bytecode + Python Virtual Machine)',
        'Organização padronizada de diretórios em C:\\dev e verificação do Python 3.13/3.14 no PATH',
        'VS Code com extensões oficiais: Python, Pylance e Ruff (linting e formatação)',
        'Git vs GitHub, criação de .gitignore, uso de git config --local e protocolo de logout seguro às 22h00'
      ],
      labs: [
        'Criação e execução do primeiro script ola.py no terminal integrado',
        'Implementação de algo_00_saudacao.py utilizando input() e f-strings',
        'Inicialização de repositório Git local com .gitignore e commit inicial'
      ],
      keywords: 'setup python cpython pvm bytecode vscode pylance ruff git github gitignore logout'
    },
    {
      code: 'ALGO_01',
      title: 'Lógica, Pensamento Computacional e Narrativa',
      blockId: 'bloco-2',
      blockLabel: 'Bloco II',
      schedule: 'Noite 02 · 4 h/a',
      slides: 25,
      milestone: null,
      pdf: 'materiais/ALGO_01.pdf',
      summary:
        'Abordagem 100% agnóstica de linguagem: Robô Literal, Algoritmo vs Programa, Lógica Proposicional (V/F) e Silogismos, eliminação de ambiguidade, 4 Pilares do Pensamento Computacional, 4 propriedades formais, Modelo IPO e Descrição Narrativa em 3 blocos.',
      objectives: [
        'Desenvolver raciocínio lógico sem dependência de sintaxe (abordagem 100% agnóstica).',
        'Aplicar os 4 Pilares do Pensamento Computacional na análise de problemas.',
        'Estruturar algoritmos por Descrição Narrativa seguindo o Modelo IPO (Entrada, Processamento, Saída).'
      ],
      topics: [
        'Metáfora do Robô Literal e distinção entre Algoritmo e Programa',
        'Lógica Proposicional (valores V/F), Silogismos e eliminação de ambiguidade na linguagem natural',
        '4 Pilares do Pensamento Computacional: Decomposição, Reconhecimento de Padrões, Abstração e Algoritmo',
        '4 propriedades formais dos algoritmos, Modelo IPO e Descrição Narrativa em 3 blocos'
      ],
      labs: [
        'Exercício de instruções inequívocas para o Robô Literal',
        'Modelagem IPO e Descrição Narrativa em 3 blocos para problemas cotidianos'
      ],
      keywords: 'logica agnostica robo literal proposicional silogismo pilares ipo narrativa'
    },
    {
      code: 'ALGO_02',
      title: 'Fluxogramas, Pseudocódigo e Teste de Mesa',
      blockId: 'bloco-2',
      blockLabel: 'Bloco II',
      schedule: 'Noites 03–04 · 8 h/a',
      slides: 30,
      milestone: null,
      pdf: 'materiais/ALGO_02.pdf',
      summary:
        'Simbologia ISO 5807/ANSI, 7 Regras de Ouro, fluxos sequencial, condicional, encadeado e laço com retorno, memória e variáveis (<- vs =), leitura destrutiva vs não destrutiva, Portugol didático limpo, equivalência tripla e Teste de Mesa (Dry Run) com casos de borda.',
      objectives: [
        'Representar algoritmos graficamente conforme a norma ISO 5807/ANSI e suas 7 Regras de Ouro.',
        'Distinguir atribuição (<-) de igualdade (=) e compreender leitura não destrutiva vs escrita destrutiva.',
        'Validar algoritmos manualmente por Teste de Mesa (Dry Run) antes de escrever código.'
      ],
      topics: [
        'Simbologia oficial ISO 5807/ANSI e as 7 Regras de Ouro para fluxogramas legíveis',
        'Estruturas de fluxo: sequencial, condicional, encadeado e laço com retorno',
        'Modelo de memória, variáveis (<- vs =), leitura não destrutiva vs escrita destrutiva',
        'Portugol didático limpo, equivalência tripla (Narrativa ↔ Fluxograma ↔ Portugol) e Teste de Mesa com casos de borda'
      ],
      labs: [
        'Desenho de fluxogramas ISO 5807 para problemas de decisão e repetição',
        'Execução passo a passo de Teste de Mesa (Dry Run) com tabela de rastreamento de variáveis'
      ],
      keywords: 'fluxograma iso 5807 ansi portugol pseudocodigo teste de mesa dry run borda'
    },
    {
      code: 'ALGO_03',
      title: 'Memória, Variáveis, Tipos, E/S e PEP 8',
      blockId: 'bloco-3',
      blockLabel: 'Bloco III',
      schedule: 'Noite 05 · 4 h/a',
      slides: 25,
      milestone: null,
      pdf: 'materiais/ALGO_03.pdf',
      summary:
        'Transição para Python 3.13/3.14: modelo rótulo → objeto (id(), type()), snake_case e constantes, 5 tipos primitivos (int, float, bool, str, NoneType), tipagem dinâmica e forte, input() + casting explícito, f-strings avançadas, recibo_desconto.py e Desafio Holerite.',
      objectives: [
        'Compreender o modelo de referências em Python (rótulo → objeto) utilizando id() e type().',
        'Aplicar convenções da PEP 8 (snake_case, constantes em CAIXA_ALTA) e os 5 tipos primitivos.',
        'Realizar entrada e saída formatada com input(), casting explícito e f-strings.'
      ],
      topics: [
        'Modelo de memória Python: rótulo → objeto, inspeção com id() e type()',
        'PEP 8: nomenclatura snake_case, constantes e legibilidade',
        '5 tipos primitivos (int, float, bool, str, NoneType) e tipagem dinâmica e forte',
        'Entrada com input(), casting explícito (int(), float(), str()) e f-strings avançadas'
      ],
      labs: [
        'Implementação de recibo_desconto.py com formatação monetária em f-strings',
        'Desafio Holerite: cálculo de salário bruto, descontos e salário líquido'
      ],
      keywords: 'python memoria variaveis id type pep8 snake_case int float bool str nonetype input f-string holerite'
    },
    {
      code: 'ALGO_04',
      title: 'Operadores, Expressões e Lógica Booleana',
      blockId: 'bloco-3',
      blockLabel: 'Bloco III',
      schedule: 'Noite 06 · 4 h/a',
      slides: 26,
      milestone: null,
      pdf: 'materiais/ALGO_04.pdf',
      summary:
        'Operadores aritméticos (/, // piso, %, **), atribuição composta (sem x++), precedência, encadeamento (0 <= nota <= 10), == vs is, operadores lógicos (not, and, or), Tabelas-Verdade, curto-circuito, Leis de De Morgan e precisão numérica (IEEE 754, round(), math.isclose(), Decimal).',
      objectives: [
        'Dominar operadores aritméticos, relacionais e lógicos respeitando a tabela de precedência.',
        'Aplicar Tabelas-Verdade, avaliação em curto-circuito e Leis de De Morgan na simplificação de condições.',
        'Evitar armadilhas de ponto flutuante IEEE 754 usando round(), math.isclose() e Decimal.'
      ],
      topics: [
        'Operadores aritméticos (/, // divisão inteira/piso, %, **) e atribuição composta (sem x++)',
        'Precedência de operadores, encadeamento de comparações (0 <= nota <= 10) e == vs is',
        'Operadores lógicos (not, and, or), Tabelas-Verdade, curto-circuito e Leis de De Morgan',
        'Precisão numérica em ponto flutuante (IEEE 754), round(), math.isclose() e módulo Decimal'
      ],
      labs: [
        'Expressões booleanas compostas e validação de intervalos de notas',
        'Comparação prática entre float IEEE 754, math.isclose() e Decimal em cálculos financeiros'
      ],
      keywords: 'operadores aritmeticos logicos booleana tabela verdade de morgan ieee 754 decimal isclose'
    },
    {
      code: 'ALGO_05',
      title: 'Decisão e Fluxo Condicional em Python',
      blockId: 'bloco-3',
      blockLabel: 'Bloco III',
      schedule: 'Noites 07–08 · 8 h/a',
      slides: 30,
      milestone: 'AC1',
      pdf: 'materiais/ALGO_05.pdf',
      summary:
        'if, if/else, if/elif/else vs múltiplos if ortogonais, faixas contínuas, aninhamento e guard clauses, normalização (.strip().upper()), operador in, ternário, match/case sem break, IRPF Progressivo, Score Bancário e Atividade Avaliativa 1 (AC1).',
      objectives: [
        'Escolher adequadamente entre if/elif/else mutuamente exclusivo e múltiplos if ortogonais.',
        'Reduzir aninhamento excessivo com guard clauses e normalizar entradas textuais.',
        'Utilizar match/case estrutural em Python e resolver problemas com faixas contínuas.'
      ],
      topics: [
        'Estruturas if, if/else, if/elif/else vs múltiplos if ortogonais e faixas contínuas',
        'Aninhamento, guard clauses (cláusulas de guarda) e operador ternário',
        'Normalização de strings (.strip().upper()), operador in e match/case sem break',
        'Aplicação prática e realização da Atividade Avaliativa 1 (AC1)'
      ],
      labs: [
        'Estudo de caso IRPF Progressivo por faixas contínuas',
        'Estudo de caso Score Bancário com critérios combinados e AC1'
      ],
      keywords: 'if elif else match case guard clauses ternario irpf score bancario ac1 decisao'
    },
    {
      code: 'ALGO_06',
      title: 'Estruturas de Repetição e Controle de Fluxo',
      blockId: 'bloco-3',
      blockLabel: 'Bloco III',
      schedule: 'Noites 09–11 · 12 h/a',
      slides: 32,
      milestone: 'Prova P1 (Noite 10)',
      pdf: 'materiais/ALGO_06.pdf',
      summary:
        'for ... in range(), contadores e acumuladores, extremos com None, break, continue, for/while ... else, Revisão + Prova P1, while pré-testado, padrão sentinela, decomposição de dígitos (% 10 e // 10), while True + break, laços aninhados e Elevador Interdimensional (memória O(1)).',
      objectives: [
        'Implementar laços definidos (for ... in range()) com contadores, acumuladores e busca de extremos.',
        'Controlar laços condicionais (while) com padrão sentinela e while True + break.',
        'Projetar algoritmos iterativos eficientes em memória O(1) e realizar a Prova P1.'
      ],
      topics: [
        'for ... in range(), contadores, acumuladores e rastreamento de mínimo/máximo com None',
        'Controle de fluxo: break, continue e cláusula for/while ... else',
        'while pré-testado, padrão sentinela, while True + break e decomposição de dígitos (% 10 e // 10)',
        'Laços aninhados, análise de espaço O(1) e Revisão + Prova P1 (Noite 10)'
      ],
      labs: [
        'Decomposição numérica de dígitos sem conversão para string',
        'Desafio Elevador Interdimensional com restrição de memória O(1)'
      ],
      keywords: 'for while range sentinela break continue laco repeticao p1 prova elevador interdimensional'
    },
    {
      code: 'ALGO_07',
      title: 'Listas e Coleções Básicas em Python',
      blockId: 'bloco-4',
      blockLabel: 'Bloco IV',
      schedule: 'Noites 12–13 · 8 h/a',
      slides: 32,
      milestone: null,
      pdf: 'materiais/ALGO_07.pdf',
      summary:
        'list (índices positivos/negativos, slicing, métodos, sort() vs sorted(), enumerate/zip, list comprehensions, aliasing vs .copy()), Frota de Caminhões, Matrizes 2D (evitando [[0]*4]*3, Fábrica Têxtil 3×4, diagonais, transposta), tuple, dict (.get(), .items(), frequência) e set (hash O(1) e álgebra de conjuntos).',
      objectives: [
        'Manipular listas, slicing, ordenação e comprehensions evitando bugs de aliasing.',
        'Construir e percorrer Matrizes 2D corretamente sem referências compartilhadas.',
        'Selecionar entre list, tuple, dict e set conforme a natureza e a complexidade do acesso aos dados.'
      ],
      topics: [
        'list: índices positivos/negativos, slicing, sort() vs sorted(), enumerate/zip, list comprehensions e aliasing vs .copy()',
        'Matrizes 2D: inicialização segura (evitando [[0]*4]*3), diagonais e matriz transposta',
        'tuple (imutabilidade e desempacotamento) e dict (.get(), .items(), contagem de frequência)',
        'set: tabela hash O(1), unicidade e operações da álgebra de conjuntos'
      ],
      labs: [
        'Estudo de caso Frota de Caminhões com listas e agregações',
        'Estudo de caso Fábrica Têxtil 3×4 com matrizes bidimensionais'
      ],
      keywords: 'list lista slicing matriz 2d tuple dict set hash frota caminhoes fabrica textil'
    },
    {
      code: 'ALGO_08',
      title: 'Funções, Modularização, Escopo e Type Hints',
      blockId: 'bloco-4',
      blockLabel: 'Bloco IV',
      schedule: 'Noites 14–15 · 8 h/a',
      slides: 28,
      milestone: 'AC2',
      pdf: 'materiais/ALGO_08.pdf',
      summary:
        'Responsabilidade única, funções puras vs CLI, def, parâmetros/argumentos, return vs print(), early return e retorno múltiplo, escopo LEGB, evitar global, passagem por compartilhamento, sentinela None (evitar lista=[]), Docstrings (PEP 257), Type Hints nativos, módulos .py, if __name__ == "__main__": e Atividade Avaliativa 2 (AC2).',
      objectives: [
        'Projetar funções puras com responsabilidade única, separando lógica de negócio da interface CLI.',
        'Compreender escopo LEGB, passagem por compartilhamento e o perigo de argumentos padrão mutáveis.',
        'Documentar e tipar funções com Docstrings (PEP 257) e Type Hints nativos em módulos reutilizáveis.'
      ],
      topics: [
        'Responsabilidade única, funções puras vs I/O, def, return vs print(), early return e retorno múltiplo',
        'Escopo LEGB (Local, Enclosing, Global, Built-in), por que evitar global e passagem por compartilhamento',
        'Sentinela None em parâmetros opcionais (evitando lista=[]), Docstrings PEP 257 e Type Hints nativos',
        'Organização em módulos .py, guarda if __name__ == "__main__": e Atividade Avaliativa 2 (AC2)'
      ],
      labs: [
        'Refatoração de scripts monolíticos para módulos .py com funções puras testáveis',
        'Realização da Atividade Avaliativa 2 (AC2)'
      ],
      keywords: 'funcoes def return legb modularizacao type hints docstrings pep257 main ac2'
    },
    {
      code: 'ALGO_09',
      title: 'Introdução à Recursividade em Python',
      blockId: 'bloco-4',
      blockLabel: 'Bloco IV',
      schedule: 'Noites 16–17 · 8 h/a',
      slides: 24,
      milestone: null,
      pdf: 'materiais/ALGO_09.pdf',
      summary:
        'Analogia Matryoshka, Caso Base e Convergência, Call Stack (push/pop, RecursionError, limite 1000), ida vs volta, potência, soma de lista (fatiamento vs índice), palíndromo, Fibonacci e árvore de recursão (O(2^n) vs O(n)), ausência de TCO e critério recursão vs iteração.',
      objectives: [
        'Identificar os dois pilares da recursividade: Caso Base e passo de Convergência.',
        'Rastrear a Call Stack (empilhamento e desempilhamento) e compreender RecursionError.',
        'Avaliar custo computacional (árvore de recursão) e decidir conscientemente entre recursão e iteração.'
      ],
      topics: [
        'Analogia Matryoshka, Caso Base e Convergência garantida',
        'Call Stack (push/pop), fluxo de ida vs volta, limite padrão de 1000 chamadas e RecursionError',
        'Problemas clássicos: potência, soma de lista (fatiamento vs índice) e verificação de palíndromo',
        'Árvore de recursão em Fibonacci (O(2^n) vs O(n)), ausência de TCO em Python e critério recursão vs iteração'
      ],
      labs: [
        'Implementação recursiva de potência, soma por índice e palíndromo',
        'Comparação empírica de desempenho entre Fibonacci recursivo ingênuo e iterativo'
      ],
      keywords: 'recursividade recursao matryoshka caso base call stack recursionerror fibonacci tco'
    },
    {
      code: 'ALGO_10',
      title: 'Depuração, Testes e Projetos Integrados',
      blockId: 'bloco-5',
      blockLabel: 'Bloco V',
      schedule: 'Noites 18–20 · 12 h/a',
      slides: 28,
      milestone: 'Projeto Integrador & Prova P2',
      pdf: 'materiais/ALGO_10.pdf',
      summary:
        'Tipos de erro, leitura de Traceback de baixo para cima, VS Code Debugger (Breakpoints, F5/F10/F11, Watch, Call Stack), blindagem (while True + try/except ValueError), matriz de casos de teste (nominal, borda, inválido), assert, pytest (pytest.raises, pytest.approx), Projeto Integrador (Noite 19) e Prova P2 (Noite 20).',
      objectives: [
        'Diagnosticar falhas lendo Tracebacks de baixo para cima e operando o VS Code Debugger.',
        'Blindar entradas de usuário com while True e try/except ValueError.',
        'Escrever suítes de testes automatizados com pytest cobrindo casos nominais, de borda e inválidos.'
      ],
      topics: [
        'Tipos de erro (sintaxe, execução, lógica) e leitura de Traceback de baixo para cima',
        'VS Code Debugger: Breakpoints, F5 (Continue), F10 (Step Over), F11 (Step Into), Watch e Call Stack',
        'Blindagem de entrada com while True + try/except ValueError e matriz de casos de teste (nominal, borda, inválido)',
        'assert, pytest (pytest.raises, pytest.approx), Projeto Integrador (Noite 19) e Prova P2 (Noite 20)'
      ],
      labs: [
        'Sessão prática de caça a bugs utilizando Breakpoints e Watch no VS Code',
        'Construção de suíte pytest para o Projeto Integrador e preparação para a Prova P2'
      ],
      keywords: 'depuracao debugger traceback try except valueerror assert pytest projeto integrador p2'
    }
  ];

  /* ========================================================================
     Utilitários
     ======================================================================== */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const normalizeText = (text) =>
    String(text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const savePreference = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignora indisponibilidade de localStorage
    }
  };

  /* ========================================================================
     Tema Claro / Escuro
     ======================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');

  const syncThemeUI = (isDark) => {
    if (!themeToggleBtn) return;
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Alternar para modo claro' : 'Alternar para modo escuro'
    );
    const labelSpan = themeToggleBtn.querySelector('.theme-btn-label');
    if (labelSpan) {
      labelSpan.textContent = isDark ? 'Modo claro' : 'Modo escuro';
    }
  };

  if (themeToggleBtn) {
    syncThemeUI(document.documentElement.classList.contains('dark'));
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      savePreference(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
      syncThemeUI(isDark);
    });
  }

  /* ========================================================================
     Controle de Tamanho de Fonte (A- / A / A+)
     ======================================================================== */
  const fontButtons = document.querySelectorAll('[data-font-btn]');

  const applyFontSize = (size) => {
    const valid = size === 'sm' || size === 'lg' ? size : 'md';
    document.documentElement.setAttribute('data-font-size', valid);
    fontButtons.forEach((btn) => {
      const isCurrent = btn.getAttribute('data-font-btn') === valid;
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
    savePreference(STORAGE_FONT_KEY, valid);
  };

  if (fontButtons.length > 0) {
    const initialFont = document.documentElement.getAttribute('data-font-size') || 'md';
    fontButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-font-btn') === initialFont));
      btn.addEventListener('click', () => {
        applyFontSize(btn.getAttribute('data-font-btn') || 'md');
      });
    });
  }

  /* ========================================================================
     Menu Mobile Acessível
     ======================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  const closeMobileMenu = () => {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const willOpen = !navMenu.classList.contains('is-open');
      navMenu.classList.toggle('is-open', willOpen);
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.setAttribute(
        'aria-label',
        willOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMobileMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMobileMenu();
      }
    });

    const navContainer = navMenu.closest('.header-inner');
    if (navContainer) {
      navContainer.addEventListener('focusout', (event) => {
        if (
          navMenu.classList.contains('is-open') &&
          event.relatedTarget &&
          !navContainer.contains(event.relatedTarget)
        ) {
          closeMobileMenu();
        }
      });
    }
  }

  /* ========================================================================
     Catálogo de Aulas + Filtros + Busca
     ======================================================================== */
  const modulesGrid = document.getElementById('modules-grid');
  const catalogStatus = document.getElementById('catalog-status');
  const emptyState = document.getElementById('empty-state');
  const searchInput = document.getElementById('aula-search');
  const clearSearchBtn = document.getElementById('clear-search');
  const resetFiltersBtn = document.getElementById('reset-filters');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const jumpButtons = document.querySelectorAll('[data-jump-block]');

  let activeBlock = 'todos';
  let searchQuery = '';

  const renderModules = () => {
    if (!modulesGrid || !catalogStatus || !emptyState) return;

    const normalizedQuery = normalizeText(searchQuery.trim());

    const filtered = MODULES.filter((mod) => {
      const matchesBlock = activeBlock === 'todos' || mod.blockId === activeBlock;
      if (!matchesBlock) return false;

      if (!normalizedQuery) return true;

      const haystack = normalizeText(
        [
          mod.code,
          mod.title,
          mod.blockLabel,
          mod.schedule,
          mod.milestone || '',
          mod.summary,
          mod.keywords,
          ...mod.topics,
          ...mod.labs
        ].join(' ')
      );
      return haystack.includes(normalizedQuery);
    });

    catalogStatus.textContent = `Exibindo ${filtered.length} de ${MODULES.length} módulos.`;

    if (filtered.length === 0) {
      modulesGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    modulesGrid.innerHTML = filtered
      .map((mod) => {
        const milestoneHtml = mod.milestone
          ? `<span class="badge-milestone">${escapeHtml(mod.milestone)}</span>`
          : '';

        return `
          <article class="module-card">
            <div class="module-top">
              <span class="module-code">${escapeHtml(mod.code)}</span>
              <div class="module-badges">
                <span class="badge-block">${escapeHtml(mod.blockLabel)}</span>
                ${milestoneHtml}
              </div>
            </div>
            <h3 class="module-title">${escapeHtml(mod.title)}</h3>
            <p class="module-meta">${escapeHtml(mod.schedule)} &bull; ${mod.slides} slides</p>
            <p class="module-summary">${escapeHtml(mod.summary)}</p>
            <div class="module-actions">
              <button
                type="button"
                class="btn btn-secondary"
                data-open-ementa="${escapeHtml(mod.code)}"
                aria-label="Ver ementa de ${escapeHtml(mod.code)}: ${escapeHtml(mod.title)}"
              >
                Ver ementa
              </button>
              <a
                href="${escapeHtml(mod.pdf)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
                aria-label="Abrir PDF da aula ${escapeHtml(mod.code)}: ${escapeHtml(mod.title)} (abre em nova aba)"
              >
                Abrir PDF
              </a>
            </div>
          </article>
        `;
      })
      .join('');
  };

  const setActiveFilter = (blockId) => {
    activeBlock = blockId;
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === blockId;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
    renderModules();
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFilter(btn.getAttribute('data-filter') || 'todos');
    });
  });

  if (searchInput && clearSearchBtn) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      clearSearchBtn.hidden = searchQuery.length === 0;
      renderModules();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.hidden = true;
      renderModules();
      searchInput.focus();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      setActiveFilter('todos');
      if (searchInput) searchInput.focus();
    });
  }

  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const blockId = btn.getAttribute('data-jump-block') || 'todos';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      setActiveFilter(blockId);

      const aulasSection = document.getElementById('aulas');
      const aulasTitle = document.getElementById('aulas-title');
      if (aulasSection) {
        aulasSection.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start'
        });
      }
      if (aulasTitle) {
        aulasTitle.focus({ preventScroll: true });
      }
    });
  });

  /* ========================================================================
     Modal Nativo (<dialog>) para Ementa Detalhada
     ======================================================================== */
  const ementaDialog = document.getElementById('ementa-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogMeta = document.getElementById('dialog-meta');
  const dialogSummary = document.getElementById('dialog-summary');
  const dialogObjectives = document.getElementById('dialog-objectives');
  const dialogTopics = document.getElementById('dialog-topics');
  const dialogLabs = document.getElementById('dialog-labs');
  const dialogPdfLink = document.getElementById('dialog-pdf-link');
  const dialogCloseBtn = document.getElementById('dialog-close');
  const dialogCloseFooterBtn = document.getElementById('dialog-close-footer');

  let lastTriggerBtn = null;

  const populateList = (element, items) => {
    if (!element) return;
    element.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  };

  const openEmentaModal = (code, triggerElement) => {
    if (!ementaDialog) return;
    const mod = MODULES.find((item) => item.code === code);
    if (!mod) return;

    lastTriggerBtn = triggerElement || null;

    const milestoneText = mod.milestone ? ` • Marco: ${mod.milestone}` : '';
    if (dialogMeta) {
      dialogMeta.textContent = `${mod.code} • ${mod.blockLabel} • ${mod.schedule} • ${mod.slides} slides${milestoneText}`;
    }
    if (dialogTitle) dialogTitle.textContent = mod.title;
    if (dialogSummary) dialogSummary.textContent = mod.summary;

    populateList(dialogObjectives, mod.objectives);
    populateList(dialogTopics, mod.topics);
    populateList(dialogLabs, mod.labs);

    if (dialogPdfLink) {
      dialogPdfLink.setAttribute('href', mod.pdf);
    }

    if (typeof ementaDialog.showModal === 'function') {
      ementaDialog.showModal();
      if (dialogCloseBtn) dialogCloseBtn.focus();
    }
  };

  if (modulesGrid) {
    modulesGrid.addEventListener('click', (event) => {
      const target = event.target.closest('[data-open-ementa]');
      if (!target) return;
      const code = target.getAttribute('data-open-ementa');
      if (code) openEmentaModal(code, target);
    });
  }

  if (ementaDialog) {
    const closeModal = () => {
      if (ementaDialog.open) ementaDialog.close();
    };

    if (dialogCloseBtn) dialogCloseBtn.addEventListener('click', closeModal);
    if (dialogCloseFooterBtn) dialogCloseFooterBtn.addEventListener('click', closeModal);

    // Fechar ao clicar no backdrop (fora de .dialog-surface)
    ementaDialog.addEventListener('click', (event) => {
      if (event.target === ementaDialog) {
        closeModal();
      }
    });

    // Devolver o foco ao botão que abriu o modal
    ementaDialog.addEventListener('close', () => {
      if (lastTriggerBtn && typeof lastTriggerBtn.focus === 'function') {
        lastTriggerBtn.focus();
        lastTriggerBtn = null;
      }
    });
  }

  /* ========================================================================
     Acordeões Acessíveis (#informacoes)
     ======================================================================== */
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      if (!panel) return;

      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  // Renderização inicial do catálogo
  renderModules();
})();
