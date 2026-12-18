import type { LessonData } from '../lessonTypes';
import { DEFAULT_ELASTICITY_PARAMS as BASE } from '@/engine/models/elasticity';

export const ELASTICIDADES: LessonData = {
  slug: 'elasticidades',
  domain: 'micro',
  modelId: 'elasticity',
  illustrativeNotice:
    'Exemplo ilustrativo: os preços (R$/litro) e volumes semanais de combustível simulam a sensibilidade de um conjunto de motoristas ao variar o preço na bomba.',
  youWillLearn: [
    'O que mede a elasticidade-preço da demanda (sensibilidade %)',
    'A diferença entre demanda inelástica, unitária e elástica',
    'Como a receita total (P × Q) reage quando o preço sobe',
    'Por que substitutos e prazo tornam a demanda mais elástica',
    'Elasticidade-renda (bens normais/inferiores) e cruzada (substitutos/complementares)',
  ],
  prediction: {
    id: 'pred-el-inicial',
    question:
      'Dois produtos sobem 20% de preço amanhã: (1) insulina para diabéticos e (2) gasolina em uma cidade onde todos têm carro flex e o etanol está barato. Em qual deles a receita total vendida pelos fornecedores tende a cair?',
    options: [
      {
        id: 'a',
        label: 'Na gasolina — porque os motoristas migram forte para o etanol.',
        correct: true,
        whyWrong: '',
        reasoning:
          'Quando há um substituto fácil (etanol), a demanda é elástica: uma alta de 20% derruba a quantidade vendida em mais de 20%, fazendo o faturamento (P × Q) cair.',
      },
      {
        id: 'b',
        label: 'Na insulina — porque as pessoas param de comprar quando fica cara.',
        correct: false,
        whyWrong:
          'A insulina é essencial e quase não tem substituto imediato: a quantidade cai pouquíssimo.',
        reasoning:
          'Em bens muito inelásticos, subir o preço eleva o faturamento total (P sobe mais do que Q cai).',
      },
      {
        id: 'c',
        label: 'Nos dois: subir preço sempre aumenta o faturamento.',
        correct: false,
        whyWrong:
          'Subir preço só aumenta receita quando a perda percentual de clientes é menor que o aumento percentual do preço.',
        reasoning: 'Quando a demanda é elástica (|Ep| > 1), o efeito quantidade vence o efeito preço.',
      },
    ],
  },
  eli5: {
    analogy: [
      'A elasticidade mede o quanto o consumidor “estica” ou “encolhe” a compra quando o preço muda.',
      'Pense no sal de cozinha ou em um remédio contínuo: mesmo se dobrar de preço, você compra quase a mesma quantidade — isso é demanda inelástica.',
      'Agora pense na gasolina quando você dirige um carro flex e o etanol está bem mais em conta: qualquer aumento na bomba faz você trocar de bico na hora — demanda elástica.',
      'Saber isso evita um erro clássico de quem vende: aumentar o preço nem sempre traz mais dinheiro para o caixa.',
      'Se você perde mais clientes (em %) do que ganhou no preço (em %), a receita total cai.',
    ],
    technical: [
      'A elasticidade-preço da demanda (Ep) é a razão entre a variação percentual da quantidade demandada e a variação percentual do preço. Por convenção, analisa-se seu módulo |Ep| (já que a lei da demanda torna Ep negativo).',
      'Usa-se o método do ponto médio (elasticidade-arco) para que o resultado seja idêntico ao subir de P₁ para P₂ ou descer de P₂ para P₁: Ep = [(Q₂ − Q₁)/Q̄] ÷ [(P₂ − P₁)/P̄].',
      'Se |Ep| < 1 (inelástica), P e Receita Total (RT = P × Q) variam na mesma direção. Se |Ep| > 1 (elástica), variam em direções opostas. Se |Ep| = 1 (unitária), RT é maximizada.',
    ],
    formula: 'Ep = (ΔQ / Q̄) ÷ (ΔP / P̄)   |   RT = P × Q',
  },
  steps: [
    {
      number: 1,
      shortLabel: 'O posto',
      tag: 'CONTEXTO',
      title: 'Subir o preço sempre aumenta o caixa?',
      body: [
        'Quando o dono de um posto sobe a gasolina de R$ 5,00 para R$ 6,00, duas forças competem.',
        'Ele ganha mais em cada litro vendido (efeito preço), mas vende menos litros (efeito quantidade).',
        'A elasticidade responde qual dessas duas forças vence.',
      ],
      params: { ...BASE, slope: 8, p1: 5, p2: 5 },
      visibility: { mode: 'actors-only' },
    },
    {
      number: 2,
      shortLabel: 'Inelástica',
      tag: 'CONCEITO',
      title: 'Demanda inelástica: curva em pé',
      body: [
        'Quando o produto é essencial ou tem poucos substitutos, a curva D é bem inclinada (em pé).',
        'Subindo o preço de R$ 5,00 para R$ 7,00 (+33,3%), a quantidade cai de 52 para apenas 48 litros (−8%).',
        'Como |Ep| = 0,24 (< 1), a demanda é inelástica — e a receita total salta de R$ 260 para R$ 336!',
      ],
      changes: [
        { kind: 'change', text: '|Ep| = 0,24 (inelástica)' },
        { kind: 'change', text: 'Receita: R$ 260 → R$ 336 (+R$ 76)' },
      ],
      unlocksLearnIndex: 0,
      params: { ...BASE, slope: 2, p1: 5, p2: 7 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 3,
      shortLabel: 'Elástica',
      tag: 'CONCEITO',
      title: 'Demanda elástica: curva deitada',
      body: [
        'Agora dê ao motorista um substituto fácil (carro flex + etanol barato): a curva D fica mais deitada.',
        'O mesmo aumento de R$ 5,00 para R$ 7,00 (+33,3%) derruba as vendas de 68 para 32 litros (−72%)!',
        'Com |Ep| = 2,16 (> 1), a demanda é elástica — e a receita despenca de R$ 340 para R$ 224.',
      ],
      predictionGate: {
        id: 'gate-el-receita',
        question: 'Antes de revelar: em uma demanda elástica (muitos substitutos), se o posto sobe o preço de R$ 5 para R$ 7, o que acontece com a receita total (P × Q)?',
        options: [
          {
            id: 'a',
            label: 'A receita total cai.',
            correct: true,
            whyWrong: '',
            reasoning: 'A queda percentual nas vendas é muito maior do que o aumento percentual no preço.',
          },
          {
            id: 'b',
            label: 'A receita total sobe.',
            correct: false,
            whyWrong: 'Isso só acontece quando a demanda é inelástica (|Ep| < 1).',
            reasoning: 'Com muitos substitutos, os clientes fogem rápido e derrubam o faturamento.',
          },
          {
            id: 'c',
            label: 'A receita total fica exatamente igual.',
            correct: false,
            whyWrong: 'Só fica igual quando |Ep| = 1 (elasticidade unitária).',
            reasoning: 'Em demanda elástica, P e RT se movem em sentidos opostos.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: '|Ep| = 2,16 (elástica)' },
        { kind: 'change', text: 'Receita: R$ 340 → R$ 224 (−R$ 116)' },
      ],
      unlocksLearnIndex: 1,
      params: { ...BASE, slope: 18, p1: 5, p2: 7 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 4,
      shortLabel: 'Unitária',
      tag: 'EQUILÍBRIO',
      title: 'Elasticidade unitária: receita máxima',
      body: [
        'Quando |Ep| fica perto de 1, a queda percentual na quantidade compensa quase exatamente a alta no preço.',
        'Na curva intermediária, ir de R$ 5,00 para R$ 6,00 gera |Ep| ≈ 0,81 — mas de R$ 5,50 para R$ 6,50 chega bem perto de 1,0.',
        'É nessa região que o retângulo amarelo da receita (P × Q) atinge sua maior área possível.',
      ],
      unlocksLearnIndex: 2,
      params: { ...BASE, slope: 8, p1: 5.5, p2: 6.5 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 5,
      shortLabel: 'Vertical',
      tag: 'CONCEITO',
      title: 'O extremo: perfeitamente inelástica',
      body: [
        'Se a curva for totalmente vertical (inclinação 0), a quantidade comprada é sempre 50, não importa o preço.',
        'Aqui |Ep| = 0: cada R$ 1 extra no preço vira aumento direto e proporcional na receita.',
        'É uma aproximação para medicamentos de sobrevivência no curtíssimo prazo.',
      ],
      params: { ...BASE, slope: 0, p1: 4, p2: 8 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 6,
      shortLabel: 'Mesma reta',
      tag: 'CONCEITO',
      title: 'Cuidado: inclinação ≠ elasticidade!',
      body: [
        'Mesmo em uma reta com inclinação fixa (slope = 8), a elasticidade muda conforme você sobe ou desce nela.',
        'Com preço baixo (R$ 2 → R$ 3), ela é inelástica (|Ep| = 0,26), pois R$ 1 a mais em algo barato quase não assusta.',
        'No passo seguinte, veja a exata mesma reta no topo (preços altos).',
      ],
      params: { ...BASE, slope: 8, p1: 2, p2: 3 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 7,
      shortLabel: 'Topo da reta',
      tag: 'CONCEITO',
      title: 'Mesma reta, agora elástica',
      body: [
        'A mesma inclinação (8), agora subindo de R$ 9,00 para R$ 10,00: |Ep| salta para 3,45!',
        'Por quê? Porque a elasticidade usa variações percentuais, não absolutas.',
        'Perder 8 litros quando você só vendia 26 é uma queda gigante em porcentagem.',
      ],
      selfExplain: {
        question: 'Por que perder 8 litros pesa muito mais quando você vende 26 do que quando vende 82?',
        hint: '8 ÷ 26 ≈ 31%, enquanto 8 ÷ 82 ≈ 10%. A elasticidade sempre olha para o tamanho relativo da mudança.',
      },
      params: { ...BASE, slope: 8, p1: 9, p2: 10 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 8,
      shortLabel: 'O que define',
      tag: 'CONCEITO',
      title: 'Os 4 determinantes da elasticidade',
      body: [
        '1) Substitutos próximos (gasolina vs. etanol). 2) Necessidade vs. supérfluo (remédio vs. viagem).',
        '3) Peso no orçamento (sal pesa centavos; aluguel pesa muito). 4) Horizonte de tempo (no longo prazo as pessoas adaptam rotina e trocam de carro).',
        'Por isso a mesma gasolina é menos elástica nesta semana e mais elástica daqui a dois anos.',
      ],
      unlocksLearnIndex: 3,
      params: { ...BASE, slope: 14, p1: 5.5, p2: 6.5 },
      visibility: { mode: 'split', showRevenue: true },
    },
    {
      number: 9,
      shortLabel: 'Outras',
      tag: 'CONCEITO',
      title: 'Elasticidade-renda e cruzada',
      body: [
        'A mesma lógica de Δ% serve para renda: bem normal tem Er > 0 (sobe com o salário); bem inferior tem Er < 0 (ex.: transporte mais lento ou cortes mais simples quando a renda cresce).',
        'E para o preço de outro bem (cruzada, Ec): substitutos têm Ec > 0 (gasolina sobe → etanol sobe); complementares têm Ec < 0 (café sobe → filtro de papel cai).',
        'O sinal (+ ou −) aqui é o que importa!',
      ],
      keyIdea: {
        label: 'DICA DE OURO',
        text: 'Substitutos = sinal POSITIVO (andam juntos: P da gasolina ↑ ⇒ Q do etanol ↑). Complementares = sinal NEGATIVO.',
      },
      unlocksLearnIndex: 4,
      params: { ...BASE, slope: 10, p1: 5, p2: 6 },
      visibility: { mode: 'chart-only', showRevenue: true },
    },
    {
      number: 10,
      shortLabel: 'Fórmula',
      tag: 'FÓRMULA',
      title: 'Fórmula do ponto médio',
      body: [
        'Usamos a média de Q (Q̄) e a média de P (P̄) no denominador para evitar que subir e descer o preço deem números diferentes.',
        'Veja abaixo o cálculo automático para o exemplo atual, junto com RT₁ e RT₂.',
        'Agora brinque com a inclinação e os preços na próxima etapa.',
      ],
      params: { ...BASE, slope: 12, p1: 5, p2: 6.5 },
      visibility: { mode: 'chart-only', showRevenue: true, showFormulaCard: true },
    },
  ],
  playground: {
    intro:
      'Varie a sensibilidade da curva (inclinação) e compare P₁ com P₂ para observar como |Ep| e o retângulo de receita total (RT) se comportam.',
    sliders: [
      {
        param: 'slope',
        label: 'Sensibilidade (0 = vertical, 20 = bem deitada)',
        min: 0,
        max: 20,
        step: 1,
        help: 'Quanto maior, mais fácil o consumidor troca por substitutos.',
        role: 'demand',
      },
      {
        param: 'p1',
        label: 'Preço inicial (P₁)',
        min: 2,
        max: 10,
        step: 0.5,
        unit: ' R$',
        help: 'Ponto de referência inicial na curva.',
        role: 'neutral',
      },
      {
        param: 'p2',
        label: 'Novo preço (P₂)',
        min: 2,
        max: 10,
        step: 0.5,
        unit: ' R$',
        help: 'Veja se a receita total sobe ou cai em relação a P₁.',
        role: 'supply',
      },
    ],
  },
  fading: {
    worked: {
      scenario:
        'Exemplo ilustrativo: um café sobe de P₁ = R$ 4 para P₂ = R$ 6, e as vendas caem de Q₁ = 60 para Q₂ = 40 xícaras. Calcule |Ep| pelo ponto médio e compare a receita.',
      steps: [
        { label: '1. Médias', detail: 'P̄ = (4+6)/2 = 5 | Q̄ = (60+40)/2 = 50.', result: 'P̄ = 5, Q̄ = 50' },
        { label: '2. Variações %', detail: 'ΔP% = (6−4)/5 = +40% | ΔQ% = (40−60)/50 = −40%.', result: '−40% e +40%' },
        { label: '3. Divida ΔQ% por ΔP%', detail: '−40% ÷ +40% = −1,0 (|Ep| = 1, unitária).', result: '|Ep| = 1,00' },
        { label: '4. Receita total', detail: 'RT₁ = 4×60 = R$ 240 | RT₂ = 6×40 = R$ 240 (não mudou!).', result: 'R$ 240' },
      ],
    },
    guided: {
      scenario:
        'Com lacunas: um ingresso sobe de R$ 20 para R$ 30 (ΔP% = +40% pelo ponto médio), e o público cai de 110 para 90 (ΔQ% = −20%). Complete:',
      gaps: [
        {
          id: 'elg1',
          promptBefore: '|Ep| = 20% ÷ 40% = ',
          promptAfter: ' (inelástica).',
          answer: '0.5',
          accepted: ['0,5', '0.5'],
          hint: '20 dividido por 40.',
        },
        {
          id: 'elg2',
          promptBefore: 'Nova receita RT₂ = 30 × 90 = R$ ',
          promptAfter: ',00 (acima de RT₁ = R$ 2.200).',
          answer: '2700',
          hint: '30 × 90 = ?',
        },
      ],
    },
    independent: {
      scenario:
        'Sua vez: um aplicativo de streaming sobe de R$ 40 para R$ 50 e os assinantes caem de 100 para 50. Calcule |Ep| pelo ponto médio e a nova receita RT₂:',
      questionPrice: '|Ep| pelo ponto médio (arredonde se precisar)',
      expectedPrice: 3,
      questionQty: 'Nova receita RT₂ (em R$)',
      expectedQty: 2500,
      solutionSteps: [
        'P̄ = 45, ΔP% = 10/45 = +22,22%.',
        'Q̄ = 75, ΔQ% = −50/75 = −66,67%.',
        '|Ep| = 66,67 ÷ 22,22 = 3,0 (bem elástica!).',
        'RT₂ = 50 × 50 = R$ 2.500 (caiu frente a RT₁ = R$ 4.000).',
      ],
    },
  },
  quiz: [
    {
      id: 'q-el-1',
      kind: 'mcq',
      prompt:
        'Uma pizzaria aumentou o preço em 10% e percebeu que o faturamento total (P × Q) aumentou. O que isso indica sobre a demanda dessa pizzaria nessa faixa de preço?',
      options: [
        {
          id: 'a',
          label: 'É inelástica (|Ep| < 1).',
          correct: true,
          whyWrong: '',
          reasoning: 'Quando preço sobe e receita sobe junto, a queda percentual na quantidade foi menor que 10%.',
        },
        {
          id: 'b',
          label: 'É elástica (|Ep| > 1).',
          correct: false,
          whyWrong: 'Em demanda elástica, subir preço derruba a receita total.',
          reasoning: 'Receita subindo com preço subindo é a assinatura de demanda inelástica.',
        },
        {
          id: 'c',
          label: 'A lei da demanda não vale para pizza.',
          correct: false,
          whyWrong: 'A quantidade ainda pode ter caído — apenas caiu menos que 10%.',
          reasoning: 'Demanda inelástica continua tendo inclinação negativa.',
        },
      ],
    },
    {
      id: 'q-el-2',
      kind: 'mcq',
      prompt:
        'Quando o preço da gasolina sobe 10%, o consumo de etanol hidratado aumenta 15%. Qual é a elasticidade cruzada aproximada?',
      options: [
        {
          id: 'a',
          label: '+1,5 (bens substitutos).',
          correct: true,
          whyWrong: '',
          reasoning: 'ΔQ_etanol% (+15%) ÷ ΔP_gasolina% (+10%) = +1,5. Sinal positivo indica substitutos.',
        },
        {
          id: 'b',
          label: '−1,5 (bens complementares).',
          correct: false,
          whyWrong: 'Bens complementares teriam consumo caindo quando o outro encarece.',
          reasoning: 'Como os motoristas trocam um pelo outro, a elasticidade cruzada é positiva.',
        },
        {
          id: 'c',
          label: '+0,67 (bens inferiores).',
          correct: false,
          whyWrong: 'A conta foi invertida (10 ÷ 15) e “bem inferior” refere-se à elasticidade-renda.',
          reasoning: 'Sempre coloque ΔQ% no numerador e ΔP% no denominador.',
        },
      ],
    },
    {
      id: 'q-el-3',
      kind: 'open',
      prompt:
        'Pergunta aberta (sem consultar): por que a demanda por gasolina tende a ser mais elástica no longo prazo do que no curto prazo?',
      sampleAnswer:
        'No curto prazo, o motorista já tem o mesmo carro e a mesma rotina de casa ao trabalho, então só consegue cortar poucas viagens. No longo prazo, pode trocar para carro flex/elétrico, usar transporte público ou morar mais perto do trabalho — ampliando os substitutos disponíveis.',
      rubric: [
        'Explicou rigidez de hábitos/carro no curto prazo',
        'Citou adaptações possíveis no longo prazo (substitutos, transporte, moradia)',
      ],
    },
  ],
  misconceptionIds: ['m-inclinacao-elasticidade', 'm-subir-preco-mais-receita'],
  brazilCase: {
    title: 'Gasolina, etanol e diesel nas bombas do Brasil',
    period: '2024',
    paragraphs: [
      'O Brasil tem um laboratório natural único de elasticidade: a frota de carros flex. Quando o preço do etanol hidratado fica mais competitivo em relação à gasolina nos postos, milhões de motoristas trocam de combustível na mesma semana.',
      'Em 2024, os dados oficiais da ANP mostraram exatamente essa elasticidade cruzada positiva em ação: com o etanol mais vantajoso na bomba, as vendas de etanol hidratado saltaram 33,4%, enquanto o volume de gasolina C recuou 4,0%.',
      'Já o diesel B — usado por caminhões, ônibus e máquinas agrícolas, que praticamente não têm substituto imediato — seguiu crescendo (+2,6%), ilustrando por que a presença de substitutos próximos é o principal motor da elasticidade.',
    ],
    facts: [
      {
        metric: '+33,4%',
        label: 'Crescimento nas vendas de etanol hidratado (21,66 bi de litros)',
        source: 'ANP',
        date: '2024',
      },
      {
        metric: '−4,0%',
        label: 'Retração nas vendas de gasolina C (44,19 bi de litros)',
        source: 'ANP',
        date: '2024',
      },
      {
        metric: '+2,6%',
        label: 'Alta nas vendas de diesel B (67,25 bi de litros)',
        source: 'ANP',
        date: '2024',
      },
    ],
    takeaway:
      'Onde há substituto fácil (carro flex: gasolina ↔ etanol), a demanda responde rápido. Onde não há (carga no diesel), a demanda é muito mais rígida.',
  },
  feynman: {
    prompt:
      'Explique com suas palavras o que é elasticidade-preço, por que ela não é a mesma coisa que a inclinação da curva, e como saber se um aumento de preço vai subir ou derrubar a receita de um negócio.',
    keyPoints: [
      { id: 'elf-1', text: 'Expliquei que elasticidade mede variação percentual (ΔQ% ÷ ΔP%).' },
      { id: 'elf-2', text: 'Diferenciei inelástica (|Ep|<1), unitária (=1) e elástica (>1).' },
      { id: 'elf-3', text: 'Conectei com receita total: inelástica sobe com P; elástica cai com P.' },
      { id: 'elf-4', text: 'Citei substitutos próximos e prazo como fatores-chave.' },
      { id: 'elf-5', text: 'Expliquei o sinal da elasticidade cruzada (+ substituto, − complementar) e de renda.' },
    ],
    commonPitfalls: [
      { id: 'ele-1', text: 'Evitei dizer que uma reta tem a mesma elasticidade em todos os pontos.' },
      { id: 'ele-2', text: 'Evitei afirmar que “subir preço sempre aumenta o faturamento”.' },
    ],
  },
  summary: [
    'Elasticidade mede a sensibilidade percentual (ΔQ% ÷ ΔP%); mesmo em uma reta, ela varia entre o topo (elástica) e a base (inelástica).',
    'Na faixa inelástica (|Ep| < 1), subir o preço aumenta a receita total; na elástica (|Ep| > 1), subir o preço derruba a receita.',
    'Substitutos próximos, essencialidade, peso no orçamento e tempo definem a elasticidade — como mostra a migração entre gasolina e etanol nos carros flex brasileiros.',
  ],
};
