import type { LessonData } from '../lessonTypes';
import { DEFAULT_PPF_PARAMS as BASE } from '@/engine/models/ppf';

export const ESCASSEZ: LessonData = {
  slug: 'escassez-custo-oportunidade',
  domain: 'micro',
  modelId: 'ppf',
  illustrativeNotice:
    'Exemplo ilustrativo: os volumes de soja (mil t) e máquinas (unidades) representam uma economia simplificada para visualizar escolhas, custo de oportunidade e comércio.',
  youWillLearn: [
    'Por que escassez obriga qualquer economia a escolher',
    'Como calcular o custo de oportunidade (o que se deixa de fazer)',
    'A diferença entre pontos eficientes, ociosos e inatingíveis na FPP',
    'Por que a fronteira costuma ser curva (custos crescentes)',
    'Como crescimento e comércio permitem consumir além da fronteira',
  ],
  prediction: {
    id: 'pred-esc-inicial',
    question:
      'Suponha que um país é mais produtivo do que outro na fabricação de absolutamente tudo (tanto soja quanto máquinas). Ainda assim, vale a pena os dois comercializarem entre si?',
    options: [
      {
        id: 'a',
        label: 'Sim — se cada um focar no que tem menor custo de oportunidade (vantagem comparativa).',
        correct: true,
        whyWrong: '',
        reasoning:
          'Mesmo sendo melhor em tudo (vantagem absoluta), o país mais produtivo ainda perde tempo/recursos se fabricar o item em que sua vantagem é menor. Trocar libera recursos para aquilo em que ele é proporcionalmente melhor.',
      },
      {
        id: 'b',
        label: 'Não — o país mais produtivo deve produzir tudo sozinho para não perder.',
        correct: false,
        whyWrong:
          'Isso confunde vantagem absoluta (ser melhor em tudo) com vantagem comparativa (abrir mão de menos).',
        reasoning:
          'Um cirurgião pode digitar mais rápido que seu assistente, mas ainda ganha ao delegar a digitação e focar em cirurgias. Com países, a lógica é a mesma.',
      },
      {
        id: 'c',
        label: 'Só o país mais pobre ganha; o mais rico perde na troca.',
        correct: false,
        whyWrong:
          'O comércio voluntário não é um jogo de soma zero: se o preço de troca ficar entre os dois custos de oportunidade, ambos consomem mais.',
        reasoning:
          'Com especialização, a produção total combinada dos dois países aumenta — e ambos podem alcançar pontos fora de suas próprias fronteiras.',
      },
    ],
  },
  eli5: {
    analogy: [
      'Você tem exatamente 24 horas no dia e não pode clonar a si mesmo — isso é escassez.',
      'Se decide usar a noite de sexta para estudar economia, o custo real não é só a luz acesa: é o cinema ou o descanso de que abriu mão.',
      'Esse “prêmio de segundo lugar” que você sacrificou é o custo de oportunidade.',
      'Um país inteiro enfrenta o mesmo dilema: a mesma terra, energia e horas de trabalho não podem virar soja e fábricas de máquinas ao mesmo tempo.',
      'Quando cada pessoa ou país foca no que faz sacrificando menos — e troca o resto —, todo mundo termina com mais do que se fizesse tudo sozinho.',
    ],
    technical: [
      'A Fronteira de Possibilidades de Produção (FPP) representa o conjunto de combinações máximas de bens que uma economia produz usando plenamente seus fatores (trabalho, capital, terra) e a tecnologia disponível.',
      'O custo de oportunidade marginal de expandir o bem X é a inclinação absoluta |ΔY/ΔX| da FPP. Quando os recursos são imperfeitamente substituíveis, a FPP é côncava (custo de oportunidade crescente).',
      'Pelo princípio das vantagens comparativas (David Ricardo), dois agentes ganham com o comércio quando possuem custos de oportunidade distintos e trocam a um preço relativo situado entre esses dois custos.',
    ],
    formula: 'Custo de oportunidade de X = ΔY sacrificado ÷ ΔX ganho',
  },
  steps: [
    {
      number: 1,
      shortLabel: 'O dilema',
      tag: 'CONTEXTO',
      title: 'Recursos finitos, desejos infinitos',
      body: [
        'Economia existe porque tempo, trabalho, terra e máquinas são limitados.',
        'Em nosso exemplo ilustrativo, uma economia escolhe quanto dedicar a produzir soja e quanto dedicar a fabricar máquinas.',
        'Mais recursos em um setor significam, inevitavelmente, menos recursos disponíveis para o outro.',
      ],
      keyIdea: {
        label: 'IDEIA-CHAVE',
        text: '“Não existe almoço grátis”: mesmo o que não custa dinheiro custa a melhor alternativa abandonada.',
      },
      params: { ...BASE },
      visibility: {
        mode: 'actors-only',
        showFeasible: true,
      },
    },
    {
      number: 2,
      shortLabel: 'A fronteira',
      tag: 'CONCEITO',
      title: 'A Fronteira de Possibilidades (FPP)',
      body: [
        'A linha azul mostra o máximo que o país consegue produzir usando 100% dos seus recursos.',
        'Se colocar tudo em soja, faz 80 mil toneladas e 0 máquinas. Se colocar tudo em máquinas, faz 40 unidades e 0 soja.',
        'No ponto A (meio do caminho), produz 40 mil t de soja e 20 máquinas.',
      ],
      changes: [{ kind: 'add', text: 'FPP linear: máx. 80 soja ou 40 máquinas' }],
      unlocksLearnIndex: 0,
      params: { ...BASE, allocRatio: 0.5 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        equilibriumLabel: 'A',
      },
    },
    {
      number: 3,
      shortLabel: 'Trade-off',
      tag: 'CONCEITO',
      title: 'Medindo o custo de oportunidade',
      body: [
        'Agora mova a produção de A (40 soja, 20 máq.) para B (60 soja, 10 máq.).',
        'Para ganhar +20 mil t de soja, o país precisou abrir mão de 10 máquinas.',
        'Dividindo 10 por 20: cada 1 mil t extra de soja custa exatamente 0,5 máquina.',
      ],
      changes: [
        { kind: 'change', text: 'Soja: 40 → 60 mil t (+20)' },
        { kind: 'change', text: 'Máquinas: 20 → 10 un. (−10)' },
        { kind: 'add', text: 'Custo de oportunidade: 0,5 máquina por soja' },
      ],
      selfExplain: {
        question: 'Se 1 soja custa 0,5 máquina, qual é o custo de oportunidade de 1 máquina extra?',
        hint: 'É o inverso: para fazer +10 máquinas, você perde 20 soja, então 1 máquina custa 2 soja.',
      },
      unlocksLearnIndex: 1,
      params: { ...BASE, allocRatio: 0.75 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        equilibriumLabel: 'B',
        ghostParams: { ...BASE, allocRatio: 0.5 },
        ghostLabel: 'A',
      },
    },
    {
      number: 4,
      shortLabel: 'Ocioso',
      tag: 'DESEQUILÍBRIO',
      title: 'Dentro da fronteira: recursos ociosos',
      body: [
        'Um ponto como C (dentro da área azul) é possível, mas ineficiente.',
        'Ele representa desemprego, fábricas paradas ou máquinas mal usadas.',
        'Saindo de C de volta para a linha, o país produz mais soja e mais máquinas ao mesmo tempo — sem sacrificar nada.',
      ],
      changes: [{ kind: 'change', text: 'Eficiência: 100% → 60% (ponto C interior)' }],
      params: { ...BASE, allocRatio: 0.5, efficiency: 0.6 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        ghostParams: { ...BASE, allocRatio: 0.5 },
        ghostLabel: 'A',
      },
    },
    {
      number: 5,
      shortLabel: 'Inatingível',
      tag: 'DESEQUILÍBRIO',
      title: 'Fora da fronteira: impossível hoje',
      body: [
        'O ponto D (vermelho) fica acima da FPP: hoje não há recursos nem tecnologia para alcançá-lo sozinho.',
        'Compare os três regimes: C é ineficiente, A é eficiente e D é inatingível sem ajuda.',
        'Só há duas formas de chegar lá: crescimento econômico ou comércio internacional.',
      ],
      unlocksLearnIndex: 2,
      params: { ...BASE, allocRatio: 0.5, efficiency: 1 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        showInefficientPoint: true,
        showUnattainablePoint: true,
        equilibriumLabel: 'A',
      },
    },
    {
      number: 6,
      shortLabel: 'Curvatura',
      tag: 'CONCEITO',
      title: 'Por que a FPP costuma ser curva?',
      body: [
        'No mundo real, nem toda terra serve igual para soja e nem todo trabalhador tem a mesma habilidade.',
        'As primeiras sacas de soja saem de terras excelentes (custo baixo); para expandir ainda mais, é preciso tirar recursos muito bons da indústria.',
        'Por isso a fronteira fica abaulada: o custo de oportunidade cresce quanto mais você se especializa.',
      ],
      changes: [
        { kind: 'change', text: 'FPP linear → côncava (curvatura 2,0)' },
        { kind: 'change', text: 'Custo de oportunidade agora varia ao longo da curva' },
      ],
      unlocksLearnIndex: 3,
      params: { ...BASE, allocRatio: 0.75, curvature: 2 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        equilibriumLabel: 'B',
        ghostParams: { ...BASE, allocRatio: 0.75, curvature: 1 },
        ghostLabel: 'Lin.',
      },
    },
    {
      number: 7,
      shortLabel: 'Crescimento',
      tag: 'CHOQUE',
      title: 'Crescimento empurra a fronteira para fora',
      body: [
        'Melhorar educação, infraestrutura, sementes ou máquinas aumenta a produtividade da economia.',
        'A FPP inteira se expande para fora: com +25% de crescimento, o teto sobe de 80 para 100 soja e de 40 para 50 máquinas.',
        'O que antes era inatingível passa a ser possível.',
      ],
      predictionGate: {
        id: 'gate-esc-crescimento',
        question: 'Antes de revelar: uma nova tecnologia eleva a produtividade em todos os setores em 25%. O que acontece com a FPP?',
        options: [
          {
            id: 'a',
            label: 'A FPP inteira se desloca para fora (direita e cima).',
            correct: true,
            whyWrong: '',
            reasoning: 'Com mais produtividade, o país consegue produzir mais soja, mais máquinas ou mais de ambos com os mesmos recursos.',
          },
          {
            id: 'b',
            label: 'Apenas um ponto anda ao longo da mesma FPP.',
            correct: false,
            whyWrong: 'Andar na mesma FPP apenas realoca recursos sem aumentar a capacidade total.',
            reasoning: 'Progresso tecnológico expande a própria fronteira produtiva.',
          },
          {
            id: 'c',
            label: 'A FPP encolhe para dentro.',
            correct: false,
            whyWrong: 'A FPP só encolhe com perda de recursos (guerras, desastres, queda da força de trabalho).',
            reasoning: 'Maior produtividade expande as possibilidades de produção.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: 'Produtividade: +25%' },
        { kind: 'change', text: 'Capacidade: 80→100 soja | 40→50 máq.' },
      ],
      params: { ...BASE, allocRatio: 0.5, curvature: 1, growth: 1.25 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        equilibriumLabel: 'A₂',
        ghostParams: { ...BASE, allocRatio: 0.5, curvature: 1, growth: 1 },
        ghostLabel: 'A₁',
      },
    },
    {
      number: 8,
      shortLabel: 'Comércio',
      tag: 'EQUILÍBRIO',
      title: 'Ganhos do comércio: além da fronteira',
      body: [
        'Voltando à FPP inicial, suponha que o mercado mundial pague 0,8 máquina por 1 soja — mais do que o nosso custo interno (0,5).',
        'O país se especializa em soja (80 mil t) e exporta 32 mil t em troca de 25,6 máquinas.',
        'Ele termina no ponto T (48 soja, 25,6 máq.) — mais de ambos do que em A (40 soja, 20 máq.)!',
      ],
      keyIdea: {
        label: 'CONSUMA FORA DA FPP',
        text: 'A produção continua limitada pela FPP, mas o comércio amplia a fronteira de consumo.',
      },
      changes: [
        { kind: 'add', text: 'Linha de comércio (1 soja = 0,8 máq.)' },
        { kind: 'add', text: 'Ponto T (48 soja; 25,6 máq.) > A (40; 20)' },
      ],
      unlocksLearnIndex: 4,
      params: { ...BASE, allocRatio: 0.5, tradePrice: 0.8 },
      visibility: {
        mode: 'split',
        showFeasible: true,
        showTrade: true,
        equilibriumLabel: 'A',
      },
    },
    {
      number: 9,
      shortLabel: 'Resumo',
      tag: 'FÓRMULA',
      title: 'A fórmula do custo de oportunidade',
      body: [
        'Todo trade-off na FPP resume-se a uma razão: quanto de Y você abandona para ganhar uma unidade de X.',
        'A linha tracejada de comércio só fica acima da FPP quando o preço internacional supera o custo interno.',
        'Teste a curvatura, o crescimento e a eficiência agora na etapa “Brinque”.',
      ],
      params: { ...BASE, allocRatio: 0.5, tradePrice: 0.8 },
      visibility: {
        mode: 'chart-only',
        showFeasible: true,
        showTrade: true,
        showFormulaCard: true,
        equilibriumLabel: 'A',
      },
    },
  ],
  playground: {
    intro:
      'Mude a alocação entre soja e máquinas, teste custos crescentes (curvatura), ociosidade (eficiência), crescimento e o preço de troca no exterior.',
    sliders: [
      {
        param: 'allocRatio',
        label: 'Foco em soja (0 = só máq., 1 = só soja)',
        min: 0.05,
        max: 0.95,
        step: 0.05,
        help: 'Move o ponto escolhido ao longo da FPP.',
        role: 'demand',
      },
      {
        param: 'curvature',
        label: 'Curvatura (1 = reta, 2 = côncava)',
        min: 1,
        max: 2.2,
        step: 0.2,
        help: 'Quanto maior, mais rápido o custo de oportunidade cresce.',
        role: 'neutral',
      },
      {
        param: 'efficiency',
        label: 'Eficiência de uso (1 = pleno emprego)',
        min: 0.5,
        max: 1,
        step: 0.05,
        help: 'Abaixo de 1 representa recursos ociosos.',
        role: 'supply',
      },
      {
        param: 'growth',
        label: 'Crescimento / produtividade',
        min: 0.8,
        max: 1.3,
        step: 0.05,
        unit: '×',
        help: 'Desloca toda a fronteira para fora ou para dentro.',
        role: 'demand',
      },
      {
        param: 'tradePrice',
        label: 'Preço externo (máq. por soja)',
        min: 0.4,
        max: 1.0,
        step: 0.05,
        help: 'Acima de 0,5 ativa ganhos do comércio.',
        role: 'supply',
      },
    ],
  },
  fading: {
    worked: {
      scenario:
        'Exemplo ilustrativo: uma cooperativa pode colher no máximo 100 sacas de café ou 50 sacas de milho em uma semana (FPP linear). Qual o custo de oportunidade de 1 saca de café e de 1 saca de milho?',
      steps: [
        {
          label: '1. Calcule o custo de 1 saca de café',
          detail: 'Para fazer 100 café, abre mão de 50 milho: 50 ÷ 100.',
          result: '0,5 saca de milho',
        },
        {
          label: '2. Calcule o custo de 1 saca de milho',
          detail: 'Para fazer 50 milho, abre mão de 100 café: 100 ÷ 50.',
          result: '2 sacas de café',
        },
      ],
    },
    guided: {
      scenario:
        'Com lacunas: um pequeno país produz no máximo 60 toneladas de açúcar ou 30 carros (FPP linear). Complete:',
      gaps: [
        {
          id: 'eg1',
          promptBefore: 'Custo de 1 tonelada de açúcar = 30 ÷ 60 = ',
          promptAfter: ' carro.',
          answer: '0.5',
          accepted: ['0,5', '0.5'],
          hint: '30 dividido por 60 é meio (0,5).',
        },
        {
          id: 'eg2',
          promptBefore: 'Custo de 1 carro = 60 ÷ 30 = ',
          promptAfter: ' toneladas de açúcar.',
          answer: '2',
          hint: '60 dividido por 30.',
        },
      ],
    },
    independent: {
      scenario:
        'Sua vez: um estado brasileiro pode gerar no máximo 80 unidades de software ou 20 caminhões em um mês (FPP linear). Calcule os dois custos de oportunidade:',
      questionPrice: 'Custo de oportunidade de 1 software (em caminhões)',
      expectedPrice: 0.25,
      questionQty: 'Custo de oportunidade de 1 caminhão (em softwares)',
      expectedQty: 4,
      solutionSteps: [
        '1 software = 20 ÷ 80 = 0,25 caminhão.',
        '1 caminhão = 80 ÷ 20 = 4 softwares.',
      ],
    },
  },
  quiz: [
    {
      id: 'q-esc-1',
      kind: 'mcq',
      prompt:
        'Você ganhou um ingresso grátis para um show no sábado à noite. Se não for, trabalharia em um bico ganhando R$ 200 (sua única alternativa). Qual é o custo de oportunidade de ir ao show?',
      options: [
        {
          id: 'a',
          label: 'Os R$ 200 que você deixou de ganhar (além de eventuais gastos no show).',
          correct: true,
          whyWrong: '',
          reasoning: 'Custo de oportunidade é o valor da melhor alternativa sacrificada — o dinheiro não recebido conta.',
        },
        {
          id: 'b',
          label: 'Zero, porque o ingresso foi de graça.',
          correct: false,
          whyWrong: '“Grátis” significa apenas custo monetário zero do ingresso, não custo econômico zero.',
          reasoning: 'Você ainda abre mão dos R$ 200 do trabalho alternativo.',
        },
        {
          id: 'c',
          label: 'Apenas o valor do transporte até o local.',
          correct: false,
          whyWrong: 'Isso ignora o valor do seu tempo sacrificado.',
          reasoning: 'O custo econômico soma custos diretos e a melhor alternativa perdida.',
        },
      ],
    },
    {
      id: 'q-esc-2',
      kind: 'mcq',
      prompt:
        'Uma economia reduz a taxa de desemprego de 12% para 6%, colocando fábricas paradas para rodar. Como isso aparece na FPP?',
      options: [
        {
          id: 'a',
          label: 'Um movimento de um ponto interior (ocioso) em direção à própria linha da FPP.',
          correct: true,
          whyWrong: '',
          reasoning: 'A capacidade produtiva já existia; o país apenas passou a usar melhor recursos ociosos.',
        },
        {
          id: 'b',
          label: 'Um deslocamento da FPP inteira para fora.',
          correct: false,
          whyWrong: 'A FPP desloca para fora com mais recursos ou melhor tecnologia, não apenas reduzindo ociosidade.',
          reasoning: 'Reduzir desemprego aproxima o ponto atual da fronteira existente.',
        },
        {
          id: 'c',
          label: 'Um deslocamento da FPP para dentro.',
          correct: false,
          whyWrong: 'Menos desemprego aumenta a produção efetiva, não reduz a capacidade.',
          reasoning: 'O ponto se move para mais perto da fronteira eficiente.',
        },
      ],
    },
    {
      id: 'q-esc-3',
      kind: 'open',
      prompt:
        'Pergunta aberta (sem consultar): qual é a diferença entre vantagem absoluta e vantagem comparativa?',
      sampleAnswer:
        'Vantagem absoluta é conseguir produzir mais unidades de um bem usando os mesmos recursos (ou as mesmas unidades usando menos). Vantagem comparativa é produzir um bem a um custo de oportunidade menor — abrindo mão de menos do outro bem. É a vantagem comparativa que gera ganhos no comércio.',
      rubric: [
        'Definiu vantagem absoluta como maior produtividade / menor uso de insumos',
        'Definiu vantagem comparativa como menor custo de oportunidade',
        'Ligou vantagem comparativa aos ganhos do comércio',
      ],
    },
  ],
  misconceptionIds: ['m-comercio-soma-zero', 'm-gratis-sem-custo'],
  brazilCase: {
    title: 'O Brasil no comércio mundial: vantagem comparativa na prática',
    period: '2024',
    paragraphs: [
      'Em 2024, a balança comercial brasileira ilustrou em grande escala como um país usa suas vantagens comparativas. Com vasta área agricultável, tecnologia tropical (como a desenvolvida pela Embrapa) e reservas do pré-sal, o Brasil exportou fortemente commodities nas quais tem custo de oportunidade muito baixo.',
      'Ao mesmo tempo, em vez de tentar fabricar cada máquina, fertilizante ou componente eletrônico dentro de casa, o país importou US$ 262,5 bilhões — abastecendo indústrias, lavouras e consumidores com bens em que parceiros externos são mais competitivos.',
      'Nota de debate econômico: economistas concordam que o comércio gera ganhos estáticos de eficiência, mas debatem o quanto depender de poucos produtos primários expõe o país a oscilações de preço e limita o aprendizado industrial (tema retomado nas lições de crescimento e economia aberta).',
    ],
    facts: [
      {
        metric: 'US$ 337,0 bi',
        label: 'Exportações brasileiras totais (petróleo US$ 44,8 bi; soja US$ 42,9 bi)',
        source: 'MDIC / Secex',
        date: '2024',
      },
      {
        metric: 'US$ 262,5 bi',
        label: 'Importações brasileiras (+9% frente a 2023)',
        source: 'MDIC / Secex',
        date: '2024',
      },
      {
        metric: 'US$ 74,6 bi',
        label: 'Superávit comercial (2º maior da série histórica)',
        source: 'MDIC / Secex',
        date: '2024',
      },
    ],
    takeaway:
      'Trocar petróleo e soja por máquinas e insumos permite que o Brasil consuma uma cesta maior e mais variada do que se tentasse produzir tudo em isolamento.',
  },
  feynman: {
    prompt:
      'Explique para um amigo o que é custo de oportunidade, como a FPP mostra o que um país consegue produzir e por que dois países ganham ao trocar mesmo quando um é mais produtivo em tudo.',
    keyPoints: [
      { id: 'ef-1', text: 'Expliquei escassez e por que escolher algo exige abrir mão de outra coisa.' },
      { id: 'ef-2', text: 'Defini custo de oportunidade como a melhor alternativa abandonada.' },
      { id: 'ef-3', text: 'Mostrei na FPP o que é ponto eficiente, ocioso (dentro) e inatingível (fora).' },
      { id: 'ef-4', text: 'Diferenciei vantagem absoluta de vantagem comparativa.' },
      { id: 'ef-5', text: 'Mostrei que o comércio permite consumir fora da própria fronteira.' },
    ],
    commonPitfalls: [
      { id: 'ee-1', text: 'Evitei dizer que custo de oportunidade é “só o preço em reais”.' },
      { id: 'ee-2', text: 'Evitei confundir redução de desemprego com expansão da FPP.' },
    ],
  },
  summary: [
    'Escassez obriga a escolher; o custo de oportunidade é o valor da melhor alternativa sacrificada.',
    'Na FPP, pontos na linha são eficientes, pontos internos indicam ociosidade e pontos externos exigem crescimento ou comércio.',
    'Os ganhos do comércio vêm da vantagem comparativa (menor custo de oportunidade), não da vantagem absoluta.',
  ],
};
