import type { LessonData } from '../lessonTypes';
import { DEFAULT_SUPPLY_DEMAND_PARAMS as BASE } from '@/engine/models/supplyDemand';

const KPI_CORE = ['price', 'quantity', 'status'];
const KPI_ALL = ['price', 'quantity', 'status', 'cs', 'ps'];

export const OFERTA_E_DEMANDA: LessonData = {
  slug: 'oferta-e-demanda',
  domain: 'micro',
  modelId: 'supply-demand',
  illustrativeNotice:
    'Exemplo ilustrativo: os preços e quantidades do simulador (pacote de 500 g de café em milhares de unidades) foram escolhidos para facilitar a visualização do modelo.',
  youWillLearn: [
    'Por que demanda desce e oferta sobe quando o preço muda',
    'Como escassez e excesso empurram o mercado ao equilíbrio',
    'A diferença entre andar na curva e deslocar a curva',
    'O efeito de choques de demanda e de oferta (seca no café)',
    'Como ler as equações lineares e calcular P* e Q*',
  ],
  prediction: {
    id: 'pred-od-inicial',
    question:
      'Imagine uma seca forte que destrói parte da safra de café em Minas Gerais, enquanto o gosto dos brasileiros pelo cafezinho continua igual. O que tende a acontecer com o preço e com a quantidade comprada de café?',
    options: [
      {
        id: 'a',
        label: 'O preço sobe e a quantidade negociada cai.',
        correct: true,
        whyWrong: '',
        reasoning:
          'Com menos café disponível (oferta menor), o produto fica mais escasso. O preço sobe para racionar os pacotes restantes, e parte dos compradores reduz a quantidade levada para casa.',
      },
      {
        id: 'b',
        label: 'O preço sobe e a quantidade negociada também sobe.',
        correct: false,
        whyWrong:
          'Preço e quantidade só sobem juntos quando a procura (demanda) aumenta — não quando a colheita diminui.',
        reasoning:
          'A seca encolhe a oferta: mesmo com o preço mais alto, há menos café no mercado do que antes, então o volume total negociado cai.',
      },
      {
        id: 'c',
        label: 'O preço cai e a quantidade negociada cai.',
        correct: false,
        whyWrong:
          'O preço cairia se os consumidores tivessem perdido interesse pelo café, deixando pacotes sobrando.',
        reasoning:
          'Como a seca reduz a oferta enquanto a vontade de comprar permanece igual, forma-se escassez no preço antigo — e o preço sobe.',
      },
      {
        id: 'd',
        label: 'O preço não muda; apenas a fila fica maior para sempre.',
        correct: false,
        whyWrong:
          'Isso só ocorreria se o preço fosse congelado à força (tabelamento).',
        reasoning:
          'Em um mercado sem controle de preços, a disputa pelos poucos pacotes empurra o preço para cima até que a quantidade procurada volte a caber na oferta menor.',
      },
    ],
  },
  eli5: {
    analogy: [
      'Pense na feira de domingo vendendo pacotes de café moído.',
      'Quando o pacote está baratinho, quase todo mundo leva dois — mas poucos feirantes acham que vale a pena trazer tantos.',
      'Quando o pacote está bem caro, sobra café na banca porque metade dos clientes passa reto e compra chá.',
      'Sem ninguém mandar, o preço vai se ajustando até o ponto exato em que quase tudo é vendido sem fila nem sobra.',
      'Esse cabo de guerra silencioso entre quem quer comprar e quem quer vender é a oferta e a demanda.',
    ],
    technical: [
      'O modelo competitivo de oferta e demanda descreve como o sistema de preços coordena decisões descentralizadas de consumidores e firmas, supondo ceteris paribus (todos os demais determinantes mantidos constantes).',
      'A curva de demanda D relaciona cada preço à quantidade que os consumidores desejam e podem adquirir; a curva de oferta O reflete o custo marginal crescente dos produtores. O equilíbrio (Q*, P*) ocorre onde Qd(P*) = Qo(P*).',
      'Variações no próprio preço causam movimentos ao longo da curva; alterações em variáveis exógenas (renda, preferências, tecnologia, clima, insumos) deslocam a curva inteira para a esquerda ou para a direita.',
    ],
    formula: 'Qd = a − bP   |   Qo = c + dP   ⇒   P* = (a − c) / (b + d)',
  },
  steps: [
    {
      number: 1,
      shortLabel: 'A feira',
      tag: 'CONTEXTO',
      title: 'Dois lados, o mesmo café',
      body: [
        'Todo preço nasce do encontro entre dois grupos: famílias que querem café e produtores que arcam com custos para entregá-lo.',
        'Em nosso exemplo ilustrativo, acompanhamos o mercado de café moído (500 g) em uma cidade média.',
        'Ainda sem gráficos: observe o fluxo de dinheiro indo para as torrefações e de pacotes voltando para as casas.',
      ],
      keyIdea: {
        label: 'IDEIA-CHAVE',
        text: 'Antes de existir uma curva, existem pessoas reais comparando benefícios e custos em reais.',
      },
      params: { ...BASE },
      visibility: {
        mode: 'actors-only',
        showDemand: false,
        showSupply: false,
        showEquilibrium: false,
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 2,
      shortLabel: 'Demanda',
      tag: 'CONCEITO',
      title: 'O lado de quem compra',
      body: [
        'A curva azul (D) mostra quantos mil pacotes as famílias compram em cada preço, tudo o mais constante.',
        'Quanto menor o preço, maior a quantidade demandada — por isso ela inclina para baixo.',
        'A R$ 20,00, as famílias desejam 60 mil pacotes; se subir para R$ 40,00, cai para 20 mil.',
      ],
      keyIdea: {
        label: 'LEI DA DEMANDA',
        text: 'Preço mais alto incentiva economizar ou trocar por substitutos, como chá ou mate.',
      },
      changes: [{ kind: 'add', text: 'Curva de demanda D adicionada' }],
      unlocksLearnIndex: 0,
      params: { ...BASE },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: false,
        showEquilibrium: false,
        highlightPrice: 20,
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 3,
      shortLabel: 'Oferta',
      tag: 'CONCEITO',
      title: 'O lado de quem produz',
      body: [
        'A curva terracota (O) mostra quantos pacotes as empresas topam vender em cada preço.',
        'Produzir mais costuma exigir lavouras ou turnos mais caros, então ela inclina para cima.',
        'Abaixo de R$ 10,00, nenhuma empresa do exemplo cobre o custo mínimo para ofertar.',
      ],
      changes: [{ kind: 'add', text: 'Curva de oferta O adicionada' }],
      params: { ...BASE },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: false,
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 4,
      shortLabel: 'Escassez',
      tag: 'DESEQUILÍBRIO',
      title: 'Quando o preço está baixo demais',
      body: [
        'Suponha que o pacote esteja a R$ 20,00. As famílias querem 60 mil, mas os produtores só entregam 20 mil.',
        'Faltam 40 mil pacotes: é a escassez (excesso de demanda).',
        'Com fila e prateleira vazia, quem valoriza mais o café aceita pagar mais — e o preço começa a subir.',
      ],
      changes: [
        { kind: 'change', text: 'Preço observado: R$ 20,00' },
        { kind: 'change', text: 'Qd (60 mil) > Qo (20 mil) → escassez de 40 mil' },
      ],
      selfExplain: {
        question: 'Por que apenas 20 mil pacotes são negociados se as famílias querem 60 mil?',
        hint: 'Ninguém consegue comprar o que não foi produzido: o volume trocado é sempre o menor entre Qd e Qo.',
      },
      params: { ...BASE, observedPrice: 20 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: false,
        showObservedPrice: true,
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 5,
      shortLabel: 'Excesso',
      tag: 'DESEQUILÍBRIO',
      title: 'Quando o preço está alto demais',
      body: [
        'Agora teste R$ 40,00. Os produtores levam 60 mil pacotes, mas os clientes só compram 20 mil.',
        'Sobram 40 mil pacotes encalhados no estoque: é o excesso de oferta.',
        'Para não perder o café parado, os vendedores baixam o preço com promoções.',
      ],
      changes: [
        { kind: 'change', text: 'Preço observado: R$ 20,00 → R$ 40,00' },
        { kind: 'change', text: 'Qo (60 mil) > Qd (20 mil) → excesso de 40 mil' },
      ],
      params: { ...BASE, observedPrice: 40 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: false,
        showObservedPrice: true,
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 6,
      shortLabel: 'Equilíbrio',
      tag: 'EQUILÍBRIO',
      title: 'O cruzamento: ponto de equilíbrio',
      body: [
        'A R$ 30,00, as duas curvas se cruzam: famílias querem 40 mil e empresas ofertam 40 mil.',
        'Não há fila nem estoque encalhado — o preço perde o motivo para subir ou cair.',
        'As áreas sombreadas mostram o ganho líquido de compradores (EC) e vendedores (EP) nessas trocas.',
      ],
      keyIdea: {
        label: 'ATENÇÃO',
        text: 'Equilíbrio não significa que o preço é “justo” ou barato para todos; significa apenas que Qd = Qo.',
      },
      changes: [
        { kind: 'add', text: 'Equilíbrio E₁ = (40 mil, R$ 30,00)' },
        { kind: 'add', text: 'Excedentes: EC = R$ 400 mil | EP = R$ 400 mil' },
      ],
      unlocksLearnIndex: 1,
      params: { ...BASE, observedPrice: 0 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        equilibriumLabel: 'E₁',
        visibleKpis: KPI_ALL,
      },
    },
    {
      number: 7,
      shortLabel: 'Na curva',
      tag: 'CONCEITO',
      title: 'Movimento ao longo da curva',
      body: [
        'Se apenas o preço do café muda de R$ 30,00 para R$ 36,00, a curva D não se mexe.',
        'Nós apenas deslizamos para outro ponto da mesma linha: a quantidade demandada cai de 40 para 28 mil.',
        'Guarde a regra: mudança no preço do próprio bem nunca desloca a curva.',
      ],
      changes: [{ kind: 'change', text: 'Ponto destacado em D: P = R$ 36,00 → Qd = 28 mil' }],
      unlocksLearnIndex: 2,
      params: { ...BASE },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        highlightPrice: 36,
        equilibriumLabel: 'E₁',
        visibleKpis: KPI_CORE,
      },
    },
    {
      number: 8,
      shortLabel: 'Choque D',
      tag: 'CHOQUE',
      title: 'A renda sobe: demanda desloca',
      body: [
        'Quando muda algo fora dos eixos — como aumento da renda média ou um inverno rigoroso — a curva inteira D anda para a direita.',
        'Compare com o fantasma tracejado (E₁): agora, em qualquer preço, as pessoas querem mais café.',
        'O novo equilíbrio E₂ tem preço maior (R$ 34,00) e quantidade maior (48 mil).',
      ],
      changes: [
        { kind: 'change', text: 'Demanda desloca para a direita (+16 mil)' },
        { kind: 'change', text: 'P*: R$ 30,00 → R$ 34,00 | Q*: 40 → 48 mil' },
      ],
      predictionGate: {
        id: 'gate-od-demanda',
        question: 'Antes de revelar: se a renda das famílias subir e a curva de demanda for para a direita, o que acontece com P* e Q*?',
        options: [
          {
            id: 'a',
            label: 'P* sobe e Q* sobe.',
            correct: true,
            whyWrong: '',
            reasoning: 'Com mais gente disputando café em cada preço, o preço sobe e incentiva produtores a ofertar mais unidades.',
          },
          {
            id: 'b',
            label: 'P* sobe e Q* cai.',
            correct: false,
            whyWrong: 'Isso acontece quando a oferta cai, não quando a demanda sobe.',
            reasoning: 'O aumento de demanda desloca o cruzamento para cima e para a direita ao longo da oferta, elevando P* e Q*.',
          },
          {
            id: 'c',
            label: 'P* cai e Q* sobe.',
            correct: false,
            whyWrong: 'Para o preço cair com mais quantidade, a oferta precisaria aumentar (deslocar para a direita).',
            reasoning: 'Mais demanda gera escassez temporária no preço antigo, puxando o preço para cima.',
          },
        ],
      },
      params: { ...BASE, demandShift: 16 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        demandLabel: 'D₂',
        equilibriumLabel: 'E₂',
        ghostParams: BASE,
        ghostLabel: 'E₁',
        visibleKpis: KPI_ALL,
      },
    },
    {
      number: 9,
      shortLabel: 'Choque O',
      tag: 'CHOQUE',
      title: 'Seca na lavoura: oferta desloca',
      body: [
        'Voltando à demanda inicial, imagine uma estiagem que reduz a safra e encarece cada saco colhido.',
        'A curva de oferta O recua para a esquerda: em qualquer preço, há menos pacotes disponíveis.',
        'O preço sobe para R$ 34,00 (como no choque anterior), mas a quantidade cai para 32 mil.',
      ],
      keyIdea: {
        label: 'DETETIVE DE PREÇOS',
        text: 'Olhe sempre para a quantidade! Preço sobe + Q sobe = choque de demanda. Preço sobe + Q cai = choque de oferta.',
      },
      changes: [
        { kind: 'change', text: 'Oferta desloca para a esquerda (−16 mil)' },
        { kind: 'change', text: 'P*: R$ 30,00 → R$ 34,00 | Q*: 40 → 32 mil' },
        { kind: 'change', text: 'EC: R$ 400 mil → R$ 256 mil' },
      ],
      selfExplain: {
        question: 'Se o preço do café subiu R$ 4,00 nos dois choques (passos 8 e 9), o que mudaria para o consumidor entre eles?',
        hint: 'No passo 8 ele comprou mais porque sua renda/vontade aumentou; no passo 9 ele paga mais por menos café e perde bem-estar (EC cai).',
      },
      predictionGate: {
        id: 'gate-od-oferta',
        question: 'Antes de revelar: uma seca desloca a oferta para a esquerda. Comparando com E₁ (R$ 30; 40 mil), para onde vai o novo equilíbrio?',
        options: [
          {
            id: 'a',
            label: 'Preço maior e quantidade menor.',
            correct: true,
            whyWrong: '',
            reasoning: 'A oferta recua ao longo da curva de demanda: menos café disponível só é distribuído a um preço mais alto.',
          },
          {
            id: 'b',
            label: 'Preço maior e quantidade maior.',
            correct: false,
            whyWrong: 'A oferta encolheu — não é possível vender mais mantendo a mesma demanda.',
            reasoning: 'O cruzamento anda para cima e para a esquerda na curva de demanda.',
          },
          {
            id: 'c',
            label: 'Preço menor e quantidade menor.',
            correct: false,
            whyWrong: 'Isso descreve uma queda na demanda, não na oferta.',
            reasoning: 'Menos produto para os mesmos compradores pressiona o preço para cima.',
          },
        ],
      },
      unlocksLearnIndex: 3,
      params: { ...BASE, supplyShift: -16 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        supplyLabel: 'O₂',
        equilibriumLabel: 'E₃',
        ghostParams: BASE,
        ghostLabel: 'E₁',
        visibleKpis: KPI_ALL,
      },
    },
    {
      number: 10,
      shortLabel: 'Fórmula',
      tag: 'FÓRMULA',
      title: 'A álgebra por trás do desenho',
      body: [
        'As duas retas que você viu são apenas equações simples ligando preço (P) e quantidade (Q).',
        'Para achar o equilíbrio, igualamos Qd = Qo e isolamos P. Depois substituímos P em qualquer uma das duas para achar Q.',
        'Agora você está pronto para mexer nos controles livremente na etapa “Brinque”.',
      ],
      changes: [{ kind: 'add', text: 'Cartão de equações exibido no palco' }],
      unlocksLearnIndex: 4,
      params: { ...BASE },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        showFormulaCard: true,
        equilibriumLabel: 'E₁',
        visibleKpis: KPI_ALL,
      },
    },
  ],
  playground: {
    intro:
      'Altere demanda, oferta ou fixe um preço observado para testar escassez, excesso e deslocamentos. Você pode “Fixar fantasma” para comparar dois cenários.',
    sliders: [
      {
        param: 'demandShift',
        label: 'Deslocamento da demanda (renda / hábito)',
        min: -30,
        max: 30,
        step: 2,
        unit: ' mil',
        help: 'Positivo = famílias querem mais café em qualquer preço.',
        role: 'demand',
      },
      {
        param: 'supplyShift',
        label: 'Deslocamento da oferta (clima / custo)',
        min: -30,
        max: 30,
        step: 2,
        unit: ' mil',
        help: 'Negativo = seca ou custo maior (menos oferta).',
        role: 'supply',
      },
      {
        param: 'observedPrice',
        label: 'Preço observado / tabelado (0 = livre)',
        min: 0,
        max: 50,
        step: 1,
        unit: ' R$',
        help: 'Defina um valor > 0 para ver escassez ou excesso.',
        role: 'neutral',
      },
    ],
  },
  fading: {
    worked: {
      scenario:
        'Exemplo ilustrativo: em uma cidade, a demanda por café é Qd = 100 − 2P e a oferta é Qo = −20 + 2P. Encontre o preço e a quantidade de equilíbrio.',
      steps: [
        {
          label: '1. Iguale quantidade demandada e ofertada',
          detail: 'No equilíbrio, tudo o que é ofertado encontra comprador.',
          result: '100 − 2P = −20 + 2P',
        },
        {
          label: '2. Agrupe os termos com P de um lado e números do outro',
          detail: 'Some 2P e some 20 nos dois lados.',
          result: '120 = 4P',
        },
        {
          label: '3. Divida para achar P*',
          detail: 'Divida 120 por 4.',
          result: 'P* = R$ 30,00',
        },
        {
          label: '4. Substitua P* em Qd (e confira em Qo)',
          detail: 'Qd = 100 − 2(30) = 40. Em Qo: −20 + 2(30) = 40. Bateu!',
          result: 'Q* = 40 mil pacotes',
        },
      ],
    },
    guided: {
      scenario:
        'Agora com lacunas: uma campanha publicitária eleva a demanda para Qd = 120 − 2P, mantendo a oferta Qo = −20 + 2P. Complete os passos:',
      gaps: [
        {
          id: 'g1',
          promptBefore: 'Igualando Qd = Qo: 120 − 2P = −20 + 2P  ⇒  ',
          promptAfter: ' = 4P',
          answer: '140',
          hint: 'Some 120 + 20.',
        },
        {
          id: 'g2',
          promptBefore: 'Dividindo por 4, o novo preço de equilíbrio é P* = R$ ',
          promptAfter: ',00',
          answer: '35',
          hint: '140 ÷ 4 = ?',
        },
        {
          id: 'g3',
          promptBefore: 'Substituindo em Qd = 120 − 2(35), temos Q* = ',
          promptAfter: ' mil pacotes.',
          answer: '50',
          hint: '120 − 70 = ?',
        },
      ],
    },
    independent: {
      scenario:
        'Sua vez (sozinho): uma quebra de safra reduz a oferta para Qo = −40 + 2P, enquanto a demanda volta a Qd = 100 − 2P. Calcule P* e Q*.',
      questionPrice: 'Preço de equilíbrio P* (em R$)',
      expectedPrice: 35,
      questionQty: 'Quantidade de equilíbrio Q* (em mil pacotes)',
      expectedQty: 30,
      solutionSteps: [
        'Iguale Qd = Qo: 100 − 2P = −40 + 2P',
        '140 = 4P  ⇒  P* = R$ 35,00',
        'Substitua: Q* = 100 − 2(35) = 30 mil pacotes (confira em Qo: −40 + 70 = 30).',
      ],
    },
  },
  quiz: [
    {
      id: 'q-od-1',
      kind: 'mcq',
      prompt:
        'Uma reportagem mostra que, no último ano, o preço do tomate subiu e a quantidade vendida nas feiras também aumentou. Qual choque explica melhor esse padrão sozinho?',
      options: [
        {
          id: 'a',
          label: 'Deslocamento da demanda para a direita.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Quando a demanda aumenta, preço e quantidade de equilíbrio sobem juntos ao longo da curva de oferta.',
        },
        {
          id: 'b',
          label: 'Deslocamento da oferta para a esquerda.',
          correct: false,
          whyWrong: 'Uma queda na oferta elevaria o preço, mas reduziria a quantidade vendida.',
          reasoning: 'Como a quantidade vendida aumentou junto com o preço, o choque veio da demanda.',
        },
        {
          id: 'c',
          label: 'Deslocamento da oferta para a direita.',
          correct: false,
          whyWrong: 'Mais oferta aumenta a quantidade, mas derruba o preço.',
          reasoning: 'O único deslocamento simples que sobe P* e Q* ao mesmo tempo é o aumento da demanda.',
        },
        {
          id: 'd',
          label: 'Deslocamento da demanda para a esquerda.',
          correct: false,
          whyWrong: 'Menos demanda derruba tanto o preço quanto a quantidade.',
          reasoning: 'Para P* e Q* subirem, a demanda precisa se deslocar para a direita.',
        },
      ],
    },
    {
      id: 'q-od-2',
      kind: 'mcq',
      prompt:
        'O preço do pão francês sobe 15% na padaria e você passa a comprar 4 pães em vez de 5. Em linguagem econômica, o que aconteceu?',
      options: [
        {
          id: 'a',
          label: 'A quantidade demandada caiu (movimento ao longo da curva).',
          correct: true,
          whyWrong: '',
          reasoning: 'Apenas o preço do próprio bem mudou; não houve alteração de renda, gosto ou outro fator externo.',
        },
        {
          id: 'b',
          label: 'A demanda por pão caiu (curva deslocou para a esquerda).',
          correct: false,
          whyWrong: 'A curva só desloca quando muda algo diferente do preço do próprio pão.',
          reasoning: 'Variação no preço próprio causa movimento ao longo da mesma curva de demanda.',
        },
        {
          id: 'c',
          label: 'A oferta de pão deslocou para a direita.',
          correct: false,
          whyWrong: 'Mais oferta derrubaria o preço em vez de subi-lo.',
          reasoning: 'A pergunta descreve a reação do consumidor ao preço mais alto: queda na quantidade demandada.',
        },
        {
          id: 'd',
          label: 'Houve excesso de demanda automático.',
          correct: false,
          whyWrong: 'Preço mais alto tende a gerar excesso de oferta (se acima do equilíbrio), não de demanda.',
          reasoning: 'Reduzir a compra porque o preço subiu é simplesmente a lei da demanda em ação.',
        },
      ],
    },
    {
      id: 'q-od-3',
      kind: 'mcq',
      prompt:
        'No nosso modelo, o equilíbrio do café é R$ 30,00 (40 mil pacotes). Se um decreto fixar o preço máximo em R$ 20,00, o que acontece?',
      options: [
        {
          id: 'a',
          label: 'Escassez: Qd > Qo e a quantidade efetivamente negociada cai abaixo de 40 mil.',
          correct: true,
          whyWrong: '',
          reasoning: 'A R$ 20,00 mais pessoas querem café, mas menos produtores topam entregar — quem limita as vendas é a oferta menor.',
        },
        {
          id: 'b',
          label: 'Mais pessoas compram café (acima de 40 mil) porque ficou barato.',
          correct: false,
          whyWrong: 'Mais pessoas querem comprar, mas não há café produzido suficiente a esse preço.',
          reasoning: 'A quantidade negociada é o mínimo entre Qd e Qo; com teto baixo, a oferta cai.',
        },
        {
          id: 'c',
          label: 'Excesso de oferta e acúmulo de estoque.',
          correct: false,
          whyWrong: 'Excesso de oferta ocorre quando o preço está acima do equilíbrio, não abaixo.',
          reasoning: 'Abaixo do equilíbrio ocorre escassez (excesso de demanda).',
        },
        {
          id: 'd',
          label: 'Nada muda porque o equilíbrio é R$ 30,00.',
          correct: false,
          whyWrong: 'Um teto abaixo do equilíbrio é vinculante e impede que o preço alcance R$ 30,00.',
          reasoning: 'O teto trava o ajuste de preços e mantém o desequilíbrio.',
        },
      ],
    },
    {
      id: 'q-od-4',
      kind: 'open',
      prompt:
        'Pergunta aberta (tente sem consultar): por que dizer que um mercado está em “equilíbrio” não significa que todas as pessoas conseguem comprar o produto?',
      sampleAnswer:
        'Equilíbrio significa apenas que, ao preço P*, a quantidade que os compradores desejam e podem pagar (Qd) é igual à quantidade que os vendedores topam produzir (Qo). Quem não consegue ou não quer pagar P* fica fora da compra — por isso equilíbrio é um conceito de coordenação, não de justiça social.',
      rubric: [
        'Mencionou que equilíbrio é Qd = Qo ao preço P*',
        'Diferenciou desejar de poder/topar pagar P*',
        'Concluiu que equilíbrio não implica acesso universal ou justiça',
      ],
    },
  ],
  misconceptionIds: ['m-demanda-vs-qtd', 'm-preco-alto-sempre-lucro', 'm-tabelar-resolve'],
  brazilCase: {
    title: 'A disparada do café moído no Brasil',
    period: '2024–2025',
    paragraphs: [
      'Entre 2024 e o início de 2025, o cafezinho virou um dos maiores símbolos da inflação de alimentos no Brasil. No supermercado, o preço do pacote disparou — um exemplo de livro de choque negativo de oferta.',
      'No campo, longos períodos de seca e temperaturas elevadas atingiram as principais regiões produtoras de Minas Gerais e São Paulo, prejudicando o desenvolvimento dos grãos. Em 2025, somou-se ainda a bienalidade negativa natural do café arábica (ano de produtividade menor).',
      'O choque não foi só brasileiro: o Vietnã, maior produtor mundial de café robusta, também enfrentou quebra de safra pela seca, derrubando estoques globais. Como o consumo mundial continuou firme, a curva de oferta recuou para a esquerda — puxando as cotações do atacado e do varejo para máximas históricas.',
    ],
    facts: [
      {
        metric: '+80,2%',
        label: 'Alta do café moído no IPCA em 12 meses (maior desde o Plano Real, 1994)',
        source: 'IBGE / IPCA',
        date: 'Abril de 2025',
      },
      {
        metric: '+4,48%',
        label: 'Variação mensal do café moído no IPCA',
        source: 'IBGE / IPCA',
        date: 'Abril de 2025',
      },
      {
        metric: 'R$ 2.769,45',
        label: 'Máxima nominal do indicador do café arábica (saca de 60 kg)',
        source: 'CEPEA/ESALQ-USP',
        date: '12 de fevereiro de 2025',
      },
    ],
    takeaway:
      'Quando o clima encolhe a oferta de um bem essencial para o hábito brasileiro, o ajuste acontece via preço mais alto e menor consumo — exatamente como no passo 9 do nosso simulador.',
  },
  feynman: {
    prompt:
      'Explique com suas próprias palavras, em um ou dois parágrafos simples (como se ensinasse um amigo que nunca estudou economia), como oferta e demanda definem o preço do café e o que acontece quando uma seca reduz a safra.',
    keyPoints: [
      { id: 'fp-1', text: 'Expliquei que a demanda cai quando o preço sobe (e a oferta sobe quando o preço sobe).' },
      { id: 'fp-2', text: 'Mostrei o que é equilíbrio (sem fila nem sobra: Qd = Qo).' },
      { id: 'fp-3', text: 'Expliquei como escassez (preço baixo) e excesso (preço alto) empurram o preço.' },
      { id: 'fp-4', text: 'Diferenciei mudança de preço (andar na curva) de choque externo (mover a curva).' },
      { id: 'fp-5', text: 'Mostrei que a seca reduz a oferta → preço sobe e quantidade cai.' },
    ],
    commonPitfalls: [
      { id: 'fe-1', text: 'Evitei dizer que “o preço subiu, então a demanda caiu” (o certo é quantidade demandada).' },
      { id: 'fe-2', text: 'Evitei dizer que equilíbrio significa “preço justo para todo mundo”.' },
      { id: 'fe-3', text: 'Não usei jargão sem explicar antes com um exemplo concreto.' },
    ],
  },
  summary: [
    'Demanda (inclinação negativa) e oferta (inclinação positiva) se cruzam no equilíbrio (Q*, P*), onde não há escassez nem excesso.',
    'Mudar o preço do próprio bem gera movimento ao longo da curva; mudar renda, gosto, clima ou custos desloca a curva inteira.',
    'Para identificar o choque, observe preço e quantidade juntos: ambos sobem em choque positivo de demanda; preço sobe e quantidade cai em choque negativo de oferta.',
  ],
};
