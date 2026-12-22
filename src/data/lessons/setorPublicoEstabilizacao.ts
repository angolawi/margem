import type { LessonData } from '../lessonTypes';
import { DEFAULT_PUBLIC_STABILIZATION_PARAMS as BASE } from '@/engine/models/publicStabilization';

export const SETOR_PUBLICO_ESTABILIZACAO: LessonData = {
  slug: 'governo-estabilizacao-desenvolvimento',
  domain: 'regulacao',
  modelId: 'public-stabilization',
  illustrativeNotice:
    'Modelo ilustrativo DA–OA: os valores de PIB potencial (80 bi) e meta de inflação (4,0% a.a.) são calibrados didaticamente para visualizar choques cíclicos, estabilização macroeconômica e expansão estrutural da capacidade produtiva.',
  youWillLearn: [
    'A evolução das funções do Estado (Liberal, Bem-Estar/Desenvolvimentista e Regulador) e a Lei de Wagner',
    'A tipologia clássica de Richard Musgrave: funções Alocativa, Distributiva e Estabilizadora',
    'Como a função estabilizadora combate recessões via política fiscal anticíclica e estabilizadores automáticos',
    'Como a política monetária e a coordenação fiscal contêm sobre-aquecimentos inflacionários',
    'A promoção do desenvolvimento econômico de longo prazo via infraestrutura e capital humano vs. simples crescimento',
  ],
  prediction: {
    id: 'pred-l19-inicial',
    question:
      'Uma economia já opera em pleno emprego (PIB efetivo igual ao PIB potencial). Se o governo quiser elevar a renda per capita de forma permanente sem acelerar a inflação, qual estratégia funciona no longo prazo?',
    options: [
      {
        id: 'a',
        label: 'Investir em infraestrutura logística, educação, saúde e P&D para expandir a capacidade produtiva (PIB potencial Y*).',
        correct: true,
        whyWrong: '',
        reasoning:
          'Quando a economia já está no pleno emprego, políticas puras de demanda apenas geram sobre-aquecimento e inflação. Só a expansão da oferta agregada e da produtividade desloca Y* de forma sustentável.',
      },
      {
        id: 'b',
        label: 'Expandir continuamente o gasto público corrente para manter a demanda agregada sempre acima do PIB potencial.',
        correct: false,
        whyWrong:
          'Forçar a demanda agregada acima da capacidade física Y* esbarra na escassez de fatores e resulta em aceleração inflacionária, não em desenvolvimento sustentável.',
        reasoning:
          'A função estabilizadora serve para suavizar desvios em relação a Y*, não para substituir a acumulação de capital físico, humano e institucional.',
      },
      {
        id: 'c',
        label: 'Reduzir os juros reais abaixo do nível neutro indefinidamente para estimular o consumo de curto prazo.',
        correct: false,
        whyWrong:
          'Juros artificialmente baixos em pleno emprego desancoram expectativas e elevam a inflação sem ampliar estradas, portos ou qualificação da mão de obra.',
        reasoning:
          'A neutralidade da moeda no longo prazo impede que estímulos nominais aumentem o produto potencial real.',
      },
    ],
  },
  eli5: {
    analogy: [
      'Pense na economia de um país como um ônibus viajando por uma estrada cheia de subidas e descidas.',
      'Nas subidas íngremes (recessões), o ônibus perde velocidade e sobram assentos vazios; o motorista pisa no acelerador fiscal e monetário para não deixar o motor morrer.',
      'Nas descidas perigosas (boom inflacionário), o ônibus embala além do limite seguro; o motorista aciona o freio dos juros e contém gastos para evitar um acidente de preços.',
      'Esse controle de acelerador e freio para manter a velocidade estável é a função estabilizadora do governo.',
      'Já promover o desenvolvimento econômico é pavimentar e duplicar a própria estrada e melhorar o motor — permitindo viajar mais rápido com segurança e levando todos os passageiros.',
    ],
    technical: [
      'Historicamente, o papel econômico do Estado evoluiu do Estado Liberal clássico (século XIX, restrito a segurança, justiça e garantia de contratos) para o Estado de Bem-Estar Social e Desenvolvimentista no pós-1929/1945 — fenômeno acompanhado pela Lei de Wagner (elasticidade-renda maior que 1 na demanda social por serviços públicos e regulação) —, reconfigurando-se a partir do fim do século XX no Estado Regulador e indutor.',
      'Na tipologia de Richard Musgrave (1959), as finanças públicas dividem-se em três funções: Alocativa (provisão de bens públicos e correção microeconômica de falhas de mercado), Distributiva (ajuste da repartição de renda via progressividade tributária e transferências) e Estabilizadora (uso das políticas fiscal, monetária e cambial sobre a demanda agregada para sustentar o pleno emprego e a estabilidade de preços).',
      'Enquanto a estabilização atua sobre o hiato cíclico do produto (Y − Y*) por meio de estabilizadores automáticos (imposto progressivo, seguro-desemprego) e medidas anticíclicas discricionárias, a promoção do desenvolvimento econômico exige políticas estruturais pelo lado da oferta — infraestrutura, capital humano, inovação e instituições inclusivas — que deslocam o produto potencial Y* e elevam indicadores qualitativos de bem-estar.',
    ],
    formula: 'Hiato = (Y − Y*) / Y*   |   Y* = 80 + 0,8 · Infraestrutura',
  },
  steps: [
    {
      number: 1,
      shortLabel: 'Evolução',
      tag: 'CONTEXTO',
      title: 'Evolução das funções do Estado e Lei de Wagner',
      body: [
        'Do Estado Liberal clássico (focado em defesa, justiça e direitos de propriedade) migrou-se, após a Crise de 1929 e o pós-guerra, para o Welfare State e o Estado Desenvolvimentista/Empresário.',
        'Segundo a Lei de Wagner, conforme a renda per capita, a industrialização e a urbanização avançam, o gasto público cresce em proporção do PIB para atender demandas elásticas por educação, saúde, previdência e regulação.',
        'Após as crises fiscais dos anos 1970–1990, consolidou-se o Estado Regulador: o governo reduz a produção empresarial direta e prioriza regulação técnica, estabilidade macroeconômica e infraestrutura social.',
      ],
      keyIdea: {
        label: 'TRANSIÇÃO INSTITUCIONAL',
        text: 'O Estado Regulador não é ausência de Estado: é a troca do Estado produtor direto pelo Estado normativo, fiscalizador e estabilizador.',
      },
      unlocksLearnIndex: 0,
      params: { ...BASE },
      visibility: {
        mode: 'actors-only',
      },
    },
    {
      number: 2,
      shortLabel: 'Musgrave',
      tag: 'CONCEITO',
      title: 'As três funções de Musgrave: Alocativa, Distributiva e Estabilizadora',
      body: [
        'Richard Musgrave (1959) classificou a intervenção econômica governamental em três funções clássicas: Alocativa, Distributiva e Estabilizadora.',
        'A função alocativa corrige falhas microeconômicas (bens públicos puros, externalidades e monopólios naturais), enquanto a distributiva reduz desigualdades via tributação progressiva e transferências focalizadas.',
        'Já a função estabilizadora opera no plano macroeconômico, calibrando gastos, tributos e juros para suavizar os ciclos econômicos, proteger o emprego e ancorar a inflação.',
      ],
      keyIdea: {
        label: 'PEGADINHA CLÁSSICA',
        text: 'Regular a tarifa de um monopólio elétrico é função alocativa; combater desemprego nacional e inflação é função estabilizadora.',
      },
      unlocksLearnIndex: 1,
      params: { ...BASE },
      visibility: {
        mode: 'actors-only',
      },
    },
    {
      number: 3,
      shortLabel: 'Pleno emprego',
      tag: 'EQUILÍBRIO',
      title: 'Equilíbrio neutro: produto no potencial e inflação na meta',
      body: [
        'No diagrama DA–OA, a reta vertical tracejada marca o PIB potencial (Y* = 80 bi): a capacidade máxima sustentável com pleno emprego dos fatores produtivos.',
        'A Demanda Agregada (DA) cruza a Oferta Agregada de curto prazo (OAcp) exatamente em Y = 80 bi, resultando em hiato do produto igual a zero.',
        'Sem ociosidade nem pressão excessiva sobre custos, a inflação anual permanece ancorada na meta ilustrativa de 4,0%.',
      ],
      changes: [{ kind: 'add', text: 'Equilíbrio neutro: Y = Y* = 80 bi | Hiato = 0% | IPCA = 4,0%' }],
      params: { ...BASE },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
      },
    },
    {
      number: 4,
      shortLabel: 'Recessão',
      tag: 'CHOQUE',
      title: 'Choque recessivo e hiato deflacionário',
      body: [
        'Uma retração abrupta da confiança privada ou da economia mundial (choque cíclico = −21) desloca a curva DA para a esquerda.',
        'O PIB efetivo cai de 80 para 68 bi, abrindo um hiato recessivo de −15,0% (desemprego cíclico elevado e máquinas paradas), enquanto a inflação recua para 2,2%.',
        'Como salários e contratos nominais são rígidos no curto prazo, esperar pelo ajuste puramente espontâneo do mercado pode prolongar a perda social de renda e empregos.',
      ],
      changes: [
        { kind: 'change', text: 'Choque cíclico privado: 0 → −21 bi' },
        { kind: 'change', text: 'PIB efetivo: 80 → 68 bi (hiato −15,0%) | IPCA: 4,0% → 2,2%' },
      ],
      selfExplain: {
        question: 'Por que a linha vertical Y* continuou em 80 bi mesmo após o PIB efetivo cair para 68 bi?',
        hint: 'Porque fábricas, rodovias e trabalhadores qualificados não desapareceram: o problema de uma recessão cíclica é falta de demanda agregada, não destruição física de capacidade.',
      },
      params: { ...BASE, cycleShock: -21 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE },
        ghostLabel: 'Meta',
      },
    },
    {
      number: 5,
      shortLabel: 'Fiscal anticíclica',
      tag: 'EQUILÍBRIO',
      title: 'Função estabilizadora: estabilizadores automáticos e impulso fiscal',
      body: [
        'Uma primeira linha de defesa opera sozinha via estabilizadores automáticos: na recessão, a arrecadação cai proporcionalmente mais que a renda e os gastos com seguro-desemprego sobem, amortecendo o consumo.',
        'Para fechar integralmente o hiato, o Tesouro executa política fiscal anticíclica discricionária (impulso fiscal = +14 em obras rápidas, transferências ou alívio tributário).',
        'Pelo multiplicador keynesiano (1,5 × 14 = +21), a DA retorna à posição original, devolvendo o PIB a 80 bi e a inflação a 4,0%.',
      ],
      predictionGate: {
        id: 'pred-l19-fiscal',
        question:
          'Diante de uma recessão com Y = 68 bi abaixo do potencial Y* = 80 bi, qual medida caracteriza uma política fiscal anticíclica correta?',
        options: [
          {
            id: 'a',
            label: 'Expandir temporariamente o gasto primário / transferências ou reduzir tributos para recompor a demanda agregada.',
            correct: true,
            whyWrong: '',
            reasoning:
              'Política anticíclica atua na direção oposta ao ciclo: injeta demanda na recessão e poupa superávits na fase de expansão.',
          },
          {
            id: 'b',
            label: 'Cortar investimentos públicos e elevar alíquotas de impostos imediatamente durante a recessão.',
            correct: false,
            whyWrong:
              'Contrair gastos e subir impostos em meio à queda da atividade é uma política pró-cíclica, que aprofunda o hiato recessivo.',
            reasoning:
              'A consolidação fiscal estrutural deve preservar espaço para que estabilizadores funcionem nas crises.',
          },
          {
            id: 'c',
            label: 'Tabelar preços industriais para impedir que a inflação caia para 2,2%.',
            correct: false,
            whyWrong:
              'Controles microeconômicos de preços distorcem a alocação relativa e não recompõem a renda agregada nem o emprego.',
            reasoning:
              'O hiato recessivo decorre de insuficiência macroeconômica de demanda, exigindo instrumentos fiscais ou monetários.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: 'Impulso fiscal anticíclico: 0 → +14 (efeito +21 na DA)' },
        { kind: 'change', text: 'PIB restaurado: 68 → 80 bi (hiato 0%) | IPCA: 4,0%' },
      ],
      unlocksLearnIndex: 2,
      params: { ...BASE, cycleShock: -21, fiscalStimulus: 14 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, cycleShock: -21 },
        ghostLabel: 'Recessão',
      },
    },
    {
      number: 6,
      shortLabel: 'Sobre-aquecimento',
      tag: 'DESEQUILÍBRIO',
      title: 'Boom de demanda e hiato inflacionário',
      body: [
        'No extremo oposto do ciclo, uma euforia de crédito ou expansão fiscal pró-cíclica (choque = +21) desloca a DA muito além da capacidade sustentável Y*.',
        'Com horas extras e uso exaustivo de máquinas, o PIB efetivo salta no curto prazo para 92 bi (+15,0% acima do potencial), mas os gargalos produtivos empurram a inflação para 5,8%.',
        'Se a autoridade econômica não intervier, expectativas inflacionárias se desancoram e desencadeiam espiral preços-salários, corroendo especialmente a renda dos mais pobres.',
      ],
      changes: [
        { kind: 'change', text: 'Choque cíclico positivo: +21 bi (excesso de demanda)' },
        { kind: 'change', text: 'PIB: 80 → 92 bi (hiato +15,0%) | IPCA sobe: 4,0% → 5,8%' },
      ],
      params: { ...BASE, cycleShock: 21 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE },
        ghostLabel: 'Neutro',
      },
    },
    {
      number: 7,
      shortLabel: 'Política monetária',
      tag: 'EQUILÍBRIO',
      title: 'Estabilização monetária: juros reais e ancoragem da inflação',
      body: [
        'Para combater o sobre-aquecimento sob o regime de metas de inflação, o Banco Central eleva o juro real acima do patamar neutro (ΔSelic real = +7 p.p.).',
        'O crédito mais caro modera o consumo de bens duráveis e o investimento especulativo (−3 × 7 = −21 na demanda autônoma), trazendo a curva DA de volta ao equilíbrio.',
        'O produto converge suavemente para Y* = 80 bi e a inflação retorna à meta de 4,0% — custo de desinflação que é muito menor quando a política fiscal coopera contendo gastos.',
      ],
      changes: [
        { kind: 'change', text: 'Política monetária: ΔJuro real 0 → +7 p.p.' },
        { kind: 'change', text: 'Hiato inflacionário eliminado: Y = 80 bi | IPCA = 4,0%' },
      ],
      selfExplain: {
        question:
          'Por que a falta de coordenação entre um Banco Central contracionista e um Tesouro expansionista prejudica o investimento privado?',
        hint: 'Porque o impulso fiscal empurra a DA para a direita, obrigando o Banco Central a manter juros reais ainda mais altos para segurar a inflação — expulsando o investimento produtivo privado (crowding-out).',
      },
      unlocksLearnIndex: 3,
      params: { ...BASE, cycleShock: 21, realInterestDelta: 7 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, cycleShock: 21 },
        ghostLabel: 'Boom',
      },
    },
    {
      number: 8,
      shortLabel: 'Limite cíclico',
      tag: 'DESEQUILÍBRIO',
      title: 'O limite da demanda: por que gasto corrente não move Y*',
      body: [
        'Partindo da economia já estabilizada em pleno emprego (Y = Y* = 80 bi), observe o que ocorre se o governo tentar crescer apenas via impulso fiscal corrente (+14) sem investir na oferta.',
        'A linha tracejada Y* permanece presa em 80 bi: o ganho de produto (92 bi) é meramente transitório e vem acompanhado de inflação alta (5,8%).',
        'Essa é a fronteira entre estabilização macroeconômica (gerir DA em torno de Y*) e promoção do desenvolvimento (expandir Y* e transformar a estrutura social).',
      ],
      keyIdea: {
        label: 'DEMANDA VS. OFERTA ESTRUTURAL',
        text: 'Política anticíclica evita o desperdício da ociosidade; política de desenvolvimento amplia a capacidade produtiva e as oportunidades humanas.',
      },
      changes: [
        { kind: 'change', text: 'Estímulo fiscal (+14) em pleno emprego sem nova infraestrutura' },
        { kind: 'change', text: 'Y* estagnado em 80 bi com inflação pressionada a 5,8%' },
      ],
      params: { ...BASE, fiscalStimulus: 14 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE },
        ghostLabel: 'Equilíbrio',
      },
    },
    {
      number: 9,
      shortLabel: 'Desenvolvimento',
      tag: 'CHOQUE',
      title: 'Promoção do desenvolvimento: infraestrutura, capital humano e instituições',
      body: [
        'Quando o Estado investe em infraestrutura logística/energética, saneamento, educação básica, ciência e segurança jurídica (Infra = 20), ele corrige externalidades positivas e atrai capital privado (crowding-in).',
        'Tanto o PIB potencial Y* quanto a curva OAcp deslocam-se para a direita: a produção sustentável salta de 80 para 96 bi (+20%) mantendo a inflação perfeitamente estável em 4,0%!',
        'Ao contrário do mero crescimento econômico (aumento quantitativo do PIB), o desenvolvimento econômico converte essa capacidade maior em longevidade, escolaridade, menor desigualdade e liberdade substantiva.',
      ],
      predictionGate: {
        id: 'pred-l19-infra',
        question:
          'Qual é o impacto macroeconômico de longo prazo quando o setor público amplia investimentos eficientes em infraestrutura logística e educação (Infra = 20)?',
        options: [
          {
            id: 'a',
            label: 'Desloca Y* e a Oferta Agregada para a direita, elevando o PIB de equilíbrio de 80 para 96 bi sem pressionar a inflação.',
            correct: true,
            whyWrong: '',
            reasoning:
              'Infraestrutura e capital humano elevam a produtividade total dos fatores (PTF), reduzindo custos unitários logísticos e ampliando a fronteira produtiva.',
          },
          {
            id: 'b',
            label: 'Aumenta apenas a demanda agregada, elevando a inflação permanentemente acima da meta.',
            correct: false,
            whyWrong:
              'Diferentemente do gasto corrente puro, o investimento em infraestrutura cria ativos produtivos que expandem a capacidade de oferta Y* na mesma direção.',
            reasoning:
              'Com a expansão simultânea de Y* e OAcp, a economia cresce sem abrir hiato inflacionário.',
          },
          {
            id: 'c',
            label: 'Mantém o PIB potencial em 80 bi, pois gastos públicos nunca afetam a produtividade privada.',
            correct: false,
            whyWrong:
              'Bens públicos de rede (rodovias, ferrovias, portos, energia, educação básica) reduzem o “custo-país” e elevam o retorno marginal do investimento privado.',
            reasoning:
              'Na literatura de crescimento endógeno (Barro, Lucas, Romer), capital humano e infraestrutura pública são motores centrais da produtividade.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: 'Investimento público estrutural (Infra): 0 → 20' },
        { kind: 'change', text: 'PIB potencial Y*: 80 → 96 bi (+20%) | IPCA estável em 4,0%' },
      ],
      unlocksLearnIndex: 4,
      params: { ...BASE, infraInvestment: 20 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE },
        ghostLabel: 'Y* inicial',
      },
    },
    {
      number: 10,
      shortLabel: 'Síntese',
      tag: 'FÓRMULA',
      title: 'Síntese: estabilizar o ciclo e expandir o potencial',
      body: [
        'Em resumo, o Estado moderno combina a função estabilizadora de curto prazo (zerando o hiato Y − Y* com políticas anticíclicas coordenadas) com políticas alocativas e distributivas pró-desenvolvimento.',
        'Enquanto juros e impulso fiscal calibram a posição da DA, investimentos de qualidade em infraestrutura, educação e marcos regulatórios estáveis expandem Y* = 80 + 0,8·Infra.',
        'Use os quatro controles na etapa “Brinque” para simular choques externos e testar diferentes respostas de política econômica.',
      ],
      selfExplain: {
        question:
          'Por que cortar investimentos públicos em infraestrutura durante ajustes fiscais mal desenhados costuma cobrar um preço alto no futuro?',
        hint: 'Porque comprime justamente o gasto que expande o PIB potencial Y* e a arrecadação futura, travando a produtividade logística e perpetuando baixo crescimento.',
      },
      params: { ...BASE, infraInvestment: 20 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        showFormulaCard: true,
      },
    },
  ],
  playground: {
    intro:
      'Simule recessões ou booms privados no choque cíclico e tente estabilizar o hiato combinando política fiscal e juros reais — depois eleve o investimento em infraestrutura para expandir Y*.',
    sliders: [
      {
        param: 'cycleShock',
        label: 'Choque cíclico privado (recessão − / boom +)',
        min: -30,
        max: 30,
        step: 3,
        unit: 'bi',
        help: 'Desloca a Demanda Agregada por oscilações de confiança, crédito ou setor externo.',
        role: 'demand',
      },
      {
        param: 'fiscalStimulus',
        label: 'Impulso fiscal primário (G − T)',
        min: -20,
        max: 24,
        step: 2,
        unit: 'un.',
        help: 'Política fiscal anticíclica (multiplicador de 1,5 sobre a demanda autônoma).',
        role: 'demand',
      },
      {
        param: 'realInterestDelta',
        label: 'Juro real acima do neutro (ΔSelic)',
        min: -4,
        max: 8,
        step: 0.5,
        unit: 'p.p.',
        help: 'Política monetária do Banco Central (cada +1 p.p. reduz a demanda autônoma em 3 bi).',
        role: 'neutral',
      },
      {
        param: 'infraInvestment',
        label: 'Infraestrutura e capital humano',
        min: 0,
        max: 30,
        step: 5,
        unit: 'un.',
        help: 'Política de desenvolvimento: expande o PIB potencial Y* em +0,8 bi por unidade sem gerar inflação.',
        role: 'supply',
      },
    ],
  },
  fading: {
    worked: {
      scenario:
        'No modelo DA–OA, uma economia com Y* = 80 bi sofre um choque recessivo externo de −21 bi na demanda autônoma (A = 80 − 21 = 59 bi). Sabendo que Y = (4·A + 3·Y*)/7 e que cada unidade de estímulo fiscal eleva A em +1,5 bi, calcule o PIB na recessão e o estímulo fiscal necessário para restaurar o pleno emprego.',
      steps: [
        {
          label: '1. PIB efetivo durante o choque recessivo',
          detail: 'Substituindo A = 59 e Y* = 80: Y = (4 × 59 + 3 × 80) ÷ 7 = (236 + 240) ÷ 7 = 476 ÷ 7.',
          result: 'Y = 68 bi (hiato recessivo de −12 bi ou −15%)',
        },
        {
          label: '2. Impulso fiscal anticíclico para zerar o hiato',
          detail: 'Para recompor +21 bi em A via multiplicador 1,5: 1,5 × Fiscal = 21 ⇒ Fiscal = 21 ÷ 1,5.',
          result: 'Impulso fiscal = +14 (Y retorna a 80 bi e IPCA a 4,0%)',
        },
      ],
    },
    guided: {
      scenario:
        'Com lacunas: considere agora um boom inflacionário de demanda privada (+18 bi) sobre Y* = 80 bi. O Banco Central ajusta o juro real (impacto de −3,0 bi em A para cada +1 p.p.) e, em paralelo, o país lança um programa estrutural Infra = 15 (onde Y* = 80 + 0,8·Infra). Complete:',
      gaps: [
        {
          id: 'l19-g1',
          promptBefore: 'Para neutralizar o choque inflacionário de +18 bi via política monetária (−3,0 × ΔJuros = −18), o BC deve subir o juro real em ',
          promptAfter: ' p.p.',
          answer: '6',
          accepted: ['6', '+6', '6,0', '6.0'],
          hint: 'Divida 18 por 3.',
        },
        {
          id: 'l19-g2',
          promptBefore: 'Com o investimento estrutural Infra = 15, o novo PIB potencial Y* = 80 + 0,8 × 15 passa a ser de ',
          promptAfter: ' bi.',
          answer: '92',
          accepted: ['92', '92,0', '92.0'],
          hint: '0,8 × 15 = 12; some aos 80 bi iniciais.',
        },
      ],
    },
    independent: {
      scenario:
        'Sua vez: um país parte da base de 80 bi e executa um plano decenal de logística e educação de Infra = 25 (com Y* = 80 + 0,8·Infra). No curto prazo, enfrenta também uma queda cíclica de −15 bi na demanda externa, que decide compensar integralmente com estímulo fiscal (multiplicador 1,5 bi por unidade). Calcule:',
      questionPrice: 'Novo PIB potencial Y* após o plano de infraestrutura (em R$ bi)',
      expectedPrice: 100,
      questionQty: 'Impulso fiscal anticíclico necessário para anular a queda de −15 bi',
      expectedQty: 10,
      solutionSteps: [
        'Novo PIB potencial: Y* = 80 + 0,8 × 25 = 80 + 20 = 100 bi.',
        'Impulso fiscal estabilizador: 1,5 × Fiscal = 15 ⇒ Fiscal = 15 ÷ 1,5 = 10 unidades.',
        'Com a demanda estabilizada e a oferta expandida, a economia opera em pleno emprego no novo patamar Y = Y* = 100 bi com inflação ancorada.',
      ],
    },
  },
  quiz: [
    {
      id: 'l19-q01',
      kind: 'mcq',
      topic: 'Funções Econômicas do Governo (Musgrave)',
      source: 'FGV — STN (Auditor Federal de Finanças e Controle)',
      prompt:
        'Na teoria clássica das finanças públicas formulada por Richard Musgrave, a atuação econômica do Estado é dividida nas funções alocativa, distributiva e estabilizadora. Assinale a alternativa que associa corretamente um instrumento governamental à sua respectiva função predominante.',
      options: [
        {
          id: 'a',
          label: 'A regulação de tarifas de saneamento básico para corrigir poder de monopólio natural pertence à função estabilizadora.',
          correct: false,
          whyWrong:
            'Corrigir uma falha microeconômica em um setor específico (monopólio natural) é tarefa clássica da função alocativa, não da estabilizadora.',
          reasoning:
            'A função estabilizadora lida com agregados macroeconômicos (nível geral de emprego, produto e preços), e não com preços relativos setoriais.',
        },
        {
          id: 'b',
          label: 'O manejo anticíclico da política fiscal e da taxa básica de juros para combater o desemprego involuntário ou a inflação pertence à função estabilizadora.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Na tipologia de Musgrave, cabe à função estabilizadora utilizar instrumentos macroeconômicos sobre a demanda agregada para manter alto nível de emprego e estabilidade da moeda.',
        },
        {
          id: 'c',
          label: 'A instituição de imposto de renda progressivo conjugado a transferências de renda a famílias vulneráveis caracteriza a função alocativa.',
          correct: false,
          whyWrong:
            'Progressividade tributária e transferências sociais visam alterar a repartição pessoal da renda gerada pelo mercado, definindo a função distributiva.',
          reasoning:
            'A função alocativa preocupa-se com a eficiência de Pareto na provisão de bens públicos e semipúblicos, enquanto a equidade pertence à função distributiva.',
        },
        {
          id: 'd',
          label: 'A oferta gratuita de iluminação pública e defesa nacional caracteriza a função distributiva, pois são bens exclusivos.',
          correct: false,
          whyWrong:
            'Defesa nacional e iluminação pública são bens públicos puros (não rivais e não excludentes), cuja provisão estatal decorre da função alocativa.',
          reasoning:
            'Como o mercado privado falha pelo problema do carona (free-rider), o Estado provê bens públicos pela função alocativa.',
        },
      ],
    },
    {
      id: 'l19-q02',
      kind: 'mcq',
      topic: 'Evolução das Funções do Governo',
      source: 'CEBRASPE — CNU (Especialista em Regulação e Políticas Públicas)',
      prompt:
        'Acerca da evolução histórica das funções econômicas do Estado — do Estado Liberal ao Estado de Bem-Estar Social/Desenvolvimentista e, posteriormente, ao Estado Regulador contemporâneo —, assinale a opção correta.',
      options: [
        {
          id: 'a',
          label: 'A transição para o Estado Regulador implicou o retorno ao laissez-faire puro do século XIX, com extinção das funções distributiva e estabilizadora.',
          correct: false,
          whyWrong:
            'O Estado Regulador não retorna ao laissez-faire: ele mantém forte atuação normativa, defesa da concorrência, políticas sociais e gestão macroeconômica.',
          reasoning:
            'A reforma do Estado substituiu a produção estatal direta de bens e serviços por concessões reguladas e políticas públicas focalizadas.',
        },
        {
          id: 'b',
          label: 'No modelo de Estado Regulador, o poder público reduz a execução empresarial direta em setores de infraestrutura e fortalece marcos legais, agências técnicas independentes e a indução do investimento privado.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Essa é a essência da transição ocorrida a partir das décadas de 1980 e 1990 (e refletida no Art. 174 da CF/88): o Estado passa de produtor direto a agente normativo, fiscalizador e planejador.',
        },
        {
          id: 'c',
          label: 'O Estado Desenvolvimentista do pós-Segunda Guerra caracterizou-se pela proibição de empresas estatais e pela ausência de planejamento indicativo.',
          correct: false,
          whyWrong:
            'Ao contrário, o período desenvolvimentista (1945–1979) apoiou-se fortemente na criação de empresas estatais em indústria de base e infraestrutura e em planos nacionais de industrialização.',
          reasoning:
            'O esgotamento fiscal e financeiro daquele modelo nos anos 1980 motivou a posterior reforma regulatória.',
        },
        {
          id: 'd',
          label: 'O consenso keynesiano pós-1929 defendia que crises de demanda agregada deveriam ser resolvidas exclusivamente pela queda espontânea dos salários nominais, sem intervenção fiscal.',
          correct: false,
          whyWrong:
            'Essa era a tese clássica pré-keynesiana; Keynes demonstrou que a rigidez nominal e a armadilha de liquidez justificam política fiscal ativa para restaurar o pleno emprego.',
          reasoning:
            'Foi justamente a Grande Depressão de 1929 que legitimou o nascimento da função estabilizadora moderna.',
        },
      ],
    },
    {
      id: 'l19-q03',
      kind: 'mcq',
      topic: 'Crescimento do Gasto Público e Lei de Wagner',
      source: 'FGV — SEFAZ-MG (Auditor Fiscal — Economia e Finanças Públicas)',
      prompt:
        'Ao analisar a evolução secular da participação do setor público na economia, Adolph Wagner formulou no final do século XIX uma proposição conhecida como “Lei de Wagner”. Segundo essa hipótese, a expansão relativa dos gastos públicos ao longo do processo de desenvolvimento decorre principalmente:',
      options: [
        {
          id: 'a',
          label: 'do aumento da complexidade urbana e industrial e da elasticidade-renda superior à unidade na demanda social por educação, saúde, cultura e regulação pública.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Para Wagner, à medida que a renda per capita cresce, a sociedade demanda mais que proporcionalmente bens meritórios/superiores e aparatos regulatórios/jurídicos para lidar com a urbanização e a divisão do trabalho.',
        },
        {
          id: 'b',
          label: 'exclusivamente da ocorrência de guerras mundiais, após as quais a carga tributária jamais retorna ao patamar anterior, independentemente da renda per capita.',
          correct: false,
          whyWrong:
            'Essa explicação refere-se ao “efeito deslocamento” (displacement effect) de Peacock e Wiseman (1961), e não à Lei de Wagner.',
          reasoning:
            'Peacock e Wiseman explicam saltos discretos do gasto em crises/guerras; Wagner explica a tendência orgânica e contínua ligada à industrialização.',
        },
        {
          id: 'c',
          label: 'da queda contínua da produtividade de todos os setores privados em relação à burocracia estatal durante a industrialização.',
          correct: false,
          whyWrong:
            'A diferença de crescimento de produtividade entre serviços intensivos em trabalho e manufatura descreve a “doença de custos de Baumol”, não a Lei de Wagner.',
          reasoning:
            'Em Baumol, o custo relativo do serviço público sobe porque a produtividade industrial cresce mais rápido, elevando salários em toda a economia.',
        },
        {
          id: 'd',
          label: 'da tendência inevitável de redução do PIB real à medida que o Estado amplia investimentos em infraestrutura básica.',
          correct: false,
          whyWrong:
            'Na Lei de Wagner, tanto o PIB quanto o gasto público crescem em termos absolutos; a razão G/PIB sobe porque G cresce mais rápido que o PIB.',
          reasoning:
            'Trata-se de crescimento relativo do setor público acompanhando a prosperidade econômica, não de retração do produto.',
        },
      ],
    },
    {
      id: 'l19-q04',
      kind: 'mcq',
      topic: 'Estabilizadores Automáticos',
      source: 'CEBRASPE — ANTT (Especialista em Regulação)',
      prompt:
        'No âmbito da função estabilizadora do setor público, distingue-se a política fiscal discricionária da atuação dos chamados estabilizadores automáticos. Configura exemplo típico de estabilizador automático anticíclico:',
      options: [
        {
          id: 'a',
          label: 'a aprovação emergencial pelo Congresso Nacional de um crédito extraordinário para construção de ferrovias.',
          correct: false,
          whyWrong:
            'Qualquer medida que exija nova deliberação legislativa ou decreto específico a cada choque constitui política fiscal discricionária.',
          reasoning:
            'Estabilizadores automáticos estão previamente embutidos nas regras permanentes do sistema tributário e previdenciário/social.',
        },
        {
          id: 'b',
          label: 'a coexistência de um imposto de renda progressivo com o programa de seguro-desemprego, que reduz automaticamente a carga tributária efetiva e eleva transferências nas recessões.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Sem necessidade de nova lei (zero defasagem decisória), na recessão a renda cai para faixas menores do IR e mais trabalhadores acionam o seguro-desemprego, sustentando a renda disponível; no boom ocorre o inverso.',
        },
        {
          id: 'c',
          label: 'a fixação constitucional de uma regra que obrigue o governo a zerar o déficit nominal todos os anos, cortando despesas sempre que a arrecadação cair.',
          correct: false,
          whyWrong:
            'Uma regra rígida de orçamento equilibrado anual sem ajuste pelo ciclo obriga a cortar gastos na recessão, funcionando como um desestabilizador pró-cíclico.',
          reasoning:
            'Por isso regras fiscais modernas utilizam metas ajustadas pelo ciclo ou bandas anticíclicas.',
        },
        {
          id: 'd',
          label: 'a elevação da taxa Selic pelo Comitê de Política Monetária (Copom) em suas reuniões periódicas.',
          correct: false,
          whyWrong:
            'As decisões do Copom são atos discricionários de política monetária, e não estabilizadores fiscais automáticos.',
          reasoning:
            'Embora siga um regime sistemático de metas, cada ajuste da taxa básica requer deliberação colegiada.',
        },
      ],
    },
    {
      id: 'l19-q05',
      kind: 'mcq',
      topic: 'Política Fiscal Anticíclica vs. Pró-cíclica',
      source: 'FGV — BCB / STN (Finanças Públicas)',
      prompt:
        'Economias emergentes historicamente enfrentaram dificuldades para executar políticas fiscais anticíclicas, incorrendo frequentemente no chamado “viés pró-cíclico”. Uma política fiscal é classificada como pró-cíclica quando o governo:',
      options: [
        {
          id: 'a',
          label: 'acumula superávits primários durante a fase de expansão econômica e amplia o déficit primário durante recessões.',
          correct: false,
          whyWrong:
            'Poupar na bonança e estimular na crise é exatamente a definição de política fiscal anticíclica.',
          reasoning:
            'A postura anticíclica amortece a amplitude das flutuações do PIB.',
        },
        {
          id: 'b',
          label: 'expande gastos permanentes aproveitando receitas extraordinárias no boom econômico e é forçado a cortar investimentos e elevar tributos durante a recessão.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Essa postura amplifica o ciclo: aquece ainda mais a economia quando já há pressão inflacionária e retira demanda justamente quando o setor privado está em queda.',
        },
        {
          id: 'c',
          label: 'mantém os estabilizadores automáticos funcionando livremente enquanto preserva o gasto estrutural crescendo em linha com o PIB potencial.',
          correct: false,
          whyWrong:
            'Deixar os estabilizadores automáticos operarem ao redor de uma trajetória estrutural sustentável gera resultado anticíclico ou neutro, nunca pró-cíclico.',
          reasoning:
            'Nessa regra, o resultado primário melhora no boom e piora temporariamente na recessão sem perder solvência.',
        },
        {
          id: 'd',
          label: 'prioriza investimentos em infraestrutura com alta taxa de retorno socioeconômico em vez de subsídios regressivos.',
          correct: false,
          whyWrong:
            'A realocação qualitativa do orçamento para investimentos produtivos melhora a eficiência alocativa e o PIB potencial, não caracterizando viés pró-cíclico.',
          reasoning:
            'A classificação pró-cíclica ou anticíclica refere-se à correlação temporal do impulso fiscal com o hiato do produto.',
        },
      ],
    },
    {
      id: 'l19-q06',
      kind: 'mcq',
      topic: 'Modelo DA–OA e Calibragem Estabilizadora',
      source: 'FGV — CGE-SC (Auditor do Estado — Economia)',
      prompt:
        'Considere uma economia cujo PIB potencial é Y* = 80 bi e cuja demanda autônoma neutra de 80 bi sofre uma retração privada de −21 bi, derrubando o PIB efetivo para 68 bi (hiato recessivo de −15%). Sabendo que cada unidade de impulso fiscal primário eleva a demanda autônoma em +1,5 bi e que Y* permanece constante no curto prazo, o impulso fiscal exato para restaurar o pleno emprego sem gerar sobre-aquecimento inflacionário é:',
      options: [
        {
          id: 'a',
          label: '+21 unidades, pois o estímulo fiscal deve igualar nominalmente a queda da demanda privada.',
          correct: false,
          whyWrong:
            'Com multiplicador de 1,5, aplicar +21 unidades geraria +31,5 bi de demanda, ultrapassando Y* e criando inflação acima da meta.',
          reasoning:
            'Ignorar o efeito multiplicador leva a sobre-dosagem (overshooting) da política anticíclica.',
        },
        {
          id: 'b',
          label: '+14 unidades, recompondo exatamente os +21 bi de demanda autônoma (1,5 × 14 = 21) e retornando o PIB a 80 bi.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Como ΔA = 1,5 × Fiscal, para compensar o choque de −21 bi basta Fiscal = 21 / 1,5 = 14, zerando o hiato (Y = Y* = 80 bi) com inflação na meta.',
        },
        {
          id: 'c',
          label: '+12 unidades, pois o hiato efetivo do PIB caiu em 12 bi (de 80 para 68 bi).',
          correct: false,
          whyWrong:
            'Aplicar +12 unidades geraria 1,5 × 12 = +18 bi em demanda autônoma, deixando ainda um choque residual de −3 bi e PIB abaixo de 80 bi.',
          reasoning:
            'Como a curva OAcp é positivamente inclinada, parte do choque de demanda foi absorvida pela queda da inflação e parte pela queda do produto.',
        },
        {
          id: 'd',
          label: '−14 unidades, reduzindo o gasto público para acompanhar a queda da atividade privada.',
          correct: false,
          whyWrong:
            'Um impulso negativo de −14 subtrairia mais 21 bi da demanda autônoma, aprofundando a depressão econômica.',
          reasoning:
            'Na recessão, o sinal da política estabilizadora deve ser expansionista (+), não contracionista (−).',
        },
      ],
    },
    {
      id: 'l19-q07',
      kind: 'mcq',
      topic: 'Coordenação Monetária e Fiscal (Regime de Metas)',
      source: 'CEBRASPE — IPEA (Técnico de Planejamento e Pesquisa)',
      prompt:
        'Em uma economia sob regime de metas de inflação que apresenta hiato do produto positivo (Y > Y*) e expectativas inflacionárias acima da meta, a interação entre as políticas monetária e fiscal é determinante para o custo da estabilização. Nesse cenário, assinale a afirmativa correta.',
      options: [
        {
          id: 'a',
          label: 'Se o Tesouro adotar expansão fiscal enquanto o Banco Central eleva a taxa básica de juros, a taxa de juros real de equilíbrio necessária para convergir a inflação à meta será maior, provocando crowding-out do investimento privado.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Políticas desalinhadas (fiscal expansionista vs. monetária contracionista) sobrecarregam o canal de juros e câmbio, encarecendo o custo de capital para o investimento produtivo privado.',
        },
        {
          id: 'b',
          label: 'A elevação da taxa real de juros pelo Banco Central desloca a curva de Oferta Agregada de longo prazo (Y*) imediatamente para a direita, acomodando o excesso de demanda.',
          correct: false,
          whyWrong:
            'A política monetária atua primordialmente moderando a Demanda Agregada e ancorando expectativas; juros altos não expandem a oferta potencial Y*.',
          reasoning:
            'Pelo contrário, juros reais persistentemente elevados tendem a frear a acumulação de capital físico.',
        },
        {
          id: 'c',
          label: 'Quando o hiato do produto é positivo (Y > Y*), há elevado desemprego cíclico, recomendando-se corte simultâneo de juros e impostos.',
          correct: false,
          whyWrong:
            'Hiato positivo (Y > Y*) significa sobre-aquecimento (produto acima da capacidade sustentável), e não recessão.',
          reasoning:
            'Cortar juros e impostos em pleno sobre-aquecimento sancionaria uma escalada inflacionária.',
        },
        {
          id: 'd',
          label: 'Sob dominância fiscal, a elevação da taxa básica de juros sempre reduz instantaneamente a dívida pública e aprecia a moeda sem qualquer risco inflacionário.',
          correct: false,
          whyWrong:
            'O conceito de dominância fiscal (Sargent & Wallace; Blanchard) descreve exatamente o oposto: quando a dívida é percebida como insustentável, subir juros piora o risco de crédito soberano, deprecia o câmbio e pode alimentar a inflação.',
          reasoning:
            'Por isso um arcabouço fiscal crível é pré-condição para a eficácia plena da política monetária.',
        },
      ],
    },
    {
      id: 'l19-q08',
      kind: 'mcq',
      topic: 'Crescimento vs. Desenvolvimento Econômico',
      source: 'FGV — ALEGO (Economista)',
      prompt:
        'A literatura moderna de desenvolvimento econômico (incluindo contribuições de Celso Furtado, Amartya Sen e Daron Acemoglu) estabelece uma distinção rigorosa entre crescimento econômico e desenvolvimento econômico. Assinale a opção que expressa corretamente essa distinção.',
      options: [
        {
          id: 'a',
          label: 'O crescimento econômico é condição suficiente para o desenvolvimento: qualquer aumento do PIB per capita reduz automaticamente a pobreza e melhora os indicadores de saúde e educação.',
          correct: false,
          whyWrong:
            'O crescimento é condição importante (muitas vezes necessária na base material), mas não suficiente: enclaves exportadores podem elevar o PIB mantendo extrema concentração de renda e exclusão social.',
          reasoning:
            'Sem instituições inclusivas e políticas públicas de capital humano, o crescimento pode não se traduzir em bem-estar amplo.',
        },
        {
          id: 'b',
          label: 'Enquanto o crescimento econômico mede a expansão quantitativa da produção agregada (PIB real ou PIB per capita), o desenvolvimento econômico abrange transformações estruturais, institucionais e qualitativas que ampliam as capacidades humanas e o bem-estar social.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Síntese exata cobrada em provas: crescimento é variável quantitativa de produto; desenvolvimento incorpora distribuição, educação, saúde, sustentabilidade ambiental e qualidade institucional.',
        },
        {
          id: 'c',
          label: 'Desenvolvimento econômico refere-se apenas ao curto prazo cíclico, ao passo que crescimento econômico refere-se exclusivamente à distribuição de renda.',
          correct: false,
          whyWrong:
            'Ambos são fenômenos de médio e longo prazo, e a distribuição/qualidade de vida integra o conceito de desenvolvimento, não a definição estrita de crescimento.',
          reasoning:
            'O curto prazo cíclico é objeto das políticas de estabilização.',
        },
        {
          id: 'd',
          label: 'O Índice de Desenvolvimento Humano (IDH) mede exclusivamente a taxa anual de crescimento da formação bruta de capital fixo industrial.',
          correct: false,
          whyWrong:
            'O IDH (PNUD), inspirado em Amartya Sen e Mahbub ul Haq, combina três dimensões: longevidade (saúde), escolaridade (educação) e renda nacional bruta per capita (PPC).',
          reasoning:
            'O IDH foi criado justamente para superar a limitação do PIB como métrica única de progresso.',
        },
      ],
    },
    {
      id: 'l19-q09',
      kind: 'mcq',
      topic: 'Infraestrutura e Promoção do Desenvolvimento',
      source: 'CEBRASPE — ANAC (Especialista em Regulação)',
      prompt:
        'A respeito do papel do Estado na promoção do desenvolvimento econômico por meio da expansão da infraestrutura logística, energética e de telecomunicações (diretamente ou via concessões e PPPs reguladas), assinale a alternativa correta.',
      options: [
        {
          id: 'a',
          label: 'Investimentos eficientes em infraestrutura geram efeito complementar (crowding-in) sobre o investimento privado, pois reduzem custos de transação e transporte, elevam a produtividade total dos fatores e deslocam o PIB potencial para a direita.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Rodovias, ferrovias, portos, aeroportos e energia confiável elevam o retorno marginal das fábricas e fazendas privadas, expandindo Y* sem pressionar a inflação de longo prazo.',
        },
        {
          id: 'b',
          label: 'Por tratarem-se de bens privados puros sem externalidades, projetos de infraestrutura de rede dispensam coordenação estatal ou regulação econômica.',
          correct: false,
          whyWrong:
            'Infraestruturas de rede exibem fortes economias de escala (monopólio natural), altos custos afundados, longos prazos de maturação e amplas externalidades positivas.',
          reasoning:
            'Essas características exigem planejamento setorial, estruturação de garantias e regulação técnica independente.',
        },
        {
          id: 'c',
          label: 'A ampliação do estoque de infraestrutura reduz a Oferta Agregada de longo prazo por retirar permanentemente trabalhadores do setor de serviços.',
          correct: false,
          whyWrong:
            'O aumento do estoque de capital de infraestrutura eleva a produtividade do trabalho em todos os setores, deslocando a Oferta Agregada de longo prazo para a direita.',
          reasoning:
            'Menos perdas logísticas e apagões significam mais produto por hora trabalhada.',
        },
        {
          id: 'd',
          label: 'Políticas de desenvolvimento baseadas em capital humano e infraestrutura só têm efeito quando a economia está em profunda recessão, sendo inócuas sobre Y* no longo prazo.',
          correct: false,
          whyWrong:
            'Ao contrário do gasto corrente puramente anticíclico, capital humano e infraestrutura são precisamente os determinantes estruturais que deslocam Y* no longo prazo.',
          reasoning:
            'Nos modelos neoclássico (Solow) e endógeno (Romer/Lucas), capital físico/humano e tecnologia definem a trajetória de longo prazo.',
        },
      ],
    },
    {
      id: 'l19-q10',
      kind: 'mcq',
      topic: 'Falhas de Mercado e Políticas de Inovação/Desenvolvimento',
      source: 'FGV — BNDES (Economista)',
      prompt:
        'Na atuação estatal voltada à promoção do desenvolvimento econômico, economistas destacam a existência de falhas de mercado dinâmicas que inibem o investimento privado ótimo em Pesquisa & Desenvolvimento (P&D), transição ecológica e projetos pioneiros de longo prazo. A intervenção pública nesses segmentos justifica-se economicamente porque:',
      options: [
        {
          id: 'a',
          label: 'o conhecimento tecnológico gera externalidades positivas (spillovers): o retorno social da inovação supera o retorno privado apropriável pela firma inovadora, levando o mercado desregulado a subinvestir em P&D.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Como novas ideias e aprendizados produtivos transbordam para concorrentes e cadeias fornecedoras (não rivalidade parcial do conhecimento), subsídios a P&D, compras públicas inovadoras e crédito de longo prazo aproximam o investimento do ótimo social.',
        },
        {
          id: 'b',
          label: 'atividades de P&D geram externalidades negativas severas que obrigam o Estado a tributar pesadamente laboratórios e universidades.',
          correct: false,
          whyWrong:
            'Inovação e educação geram externalidades positivas, razão pela qual a teoria econômica recomenda incentivo/subvenção ou provisão pública, e não imposto pigouviano.',
          reasoning:
            'Impostos pigouvianos aplicam-se a externalidades negativas, como emissões poluentes.',
        },
        {
          id: 'c',
          label: 'mercados financeiros privados sempre ofertam crédito abundante e barato de 30 anos para projetos com alta incerteza e retornos sociais difusos, cabendo ao Estado restringir essa oferta.',
          correct: false,
          whyWrong:
            'A incompletude dos mercados de crédito de longo prazo e a assimetria de informação geram escassez privada de financiamento para projetos pioneiros com fortes externalidades.',
          reasoning:
            'Bancos de desenvolvimento, garantias públicas e debêntures incentivadas atuam justamente para suprir essa falha de mercado.',
        },
        {
          id: 'd',
          label: 'a política industrial moderna deve proteger indefinidamente empresas ineficientes sem metas de produtividade ou avaliação de impacto.',
          correct: false,
          whyWrong:
            'Proteção perpétua sem contrapartidas de desempenho gera captura (rent-seeking) e ineficiência alocativa crônica.',
          reasoning:
            'A boa governança de políticas de desenvolvimento exige metas claras, temporalidade (sunset clauses) e avaliação de retorno social.',
        },
      ],
    },
    {
      id: 'l19-q11',
      kind: 'mcq',
      topic: 'Interdependência entre as Funções de Musgrave',
      source: 'CEBRASPE — ANATEL (Especialista em Regulação)',
      prompt:
        'Embora a classificação de Musgrave separe analiticamente as funções alocativa, distributiva e estabilizadora, na prática orçamentária e regulatória ocorrem conflitos (trade-offs) entre elas. Assinale a opção que descreve corretamente um desses trade-offs clássicos.',
      options: [
        {
          id: 'a',
          label: 'Um ajuste fiscal estabilizador realizado exclusivamente pelo corte abrupto de investimentos públicos em manutenção logística e saneamento melhora o resultado primário imediato, mas compromete a função alocativa e reduz o crescimento futuro do PIB potencial.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Cortar investimento público é politicamente mais fácil no curto prazo do que reformar gastos obrigatórios rígidos, mas degrada o estoque de infraestrutura e freia Y* — o clássico problema da baixa qualidade do ajuste fiscal.',
        },
        {
          id: 'b',
          label: 'A elevação extrema de tributos distorsivos sobre a produção nunca afeta a eficiência alocativa, pois as funções distributiva e alocativa operam em compartimentos estanques.',
          correct: false,
          whyWrong:
            'Tributos não lump-sum alteram preços relativos e incentivos ao trabalho e ao investimento, criando o clássico trade-off de Okun entre equidade (distributiva) e eficiência (alocativa).',
          reasoning:
            'O desenho tributário ótimo busca arrecadar e redistribuir minimizando o peso morto alocativo.',
        },
        {
          id: 'c',
          label: 'Políticas universais de educação básica de qualidade prejudicam simultaneamente a distribuição de renda e o produto potencial de longo prazo.',
          correct: false,
          whyWrong:
            'Educação básica de qualidade na primeira infância é o principal exemplo de sinergia positiva (e não conflito): reduz a desigualdade de oportunidades (distributiva) e eleva a produtividade futura (desenvolvimento/alocativa).',
          reasoning:
            'Nem toda interação entre funções é conflituosa: capital humano alinha eficiência e equidade.',
        },
        {
          id: 'd',
          label: 'A estabilidade da inflação obtida pela função estabilizadora agrava a desigualdade de renda, pois o imposto inflacionário incide apenas sobre os detentores de ativos financeiros indexados.',
          correct: false,
          whyWrong:
            'É exatamente o oposto: o imposto inflacionário é altamente regressivo, pois famílias de baixa renda retêm maior fração da renda em moeda não remunerada, enquanto os mais ricos têm acesso a ativos indexados.',
          reasoning:
            'Controlar a inflação protege o salário real dos mais pobres, harmonizando estabilização e distribuição.',
        },
      ],
    },
    {
      id: 'l19-q12',
      kind: 'open',
      topic: 'Discursiva — Estabilização vs. Promoção do Desenvolvimento',
      prompt:
        'Questão discursiva (padrão Agências Reguladoras / STN): Diferencie as três funções econômicas do governo de Richard Musgrave, explique como o Estado atua diante de um hiato recessivo (diferenciando estabilizadores automáticos de política discricionária) e justifique por que políticas puras de estímulo à demanda não substituem políticas estruturais de promoção do desenvolvimento econômico.',
      sampleAnswer:
        'Na tipologia de Musgrave, a função alocativa corrige falhas microeconômicas de mercado (provisão de bens públicos, regulação de monopólios naturais e internalização de externalidades); a função distributiva corrige desigualdades na repartição da renda via tributos progressivos e transferências sociais; e a função estabilizadora maneja as políticas fiscal, monetária e cambial para suavizar flutuações agregadas, buscando pleno emprego e estabilidade de preços. Diante de um hiato recessivo (Y < Y*), a estabilização opera primeiro pelos estabilizadores automáticos — regras permanentes como o IR progressivo e o seguro-desemprego que amortecem a queda da renda disponível sem nova lei — e, se necessário, por medidas anticíclicas discricionárias (expansão temporária do gasto/investimento ou corte de juros). Contudo, estímulos de demanda apenas reconduzem Y até o teto atual Y*: insistir neles em pleno emprego gera inflação. Promover o desenvolvimento econômico exige deslocar o próprio Y* para a direita via infraestrutura, capital humano, inovação e instituições sólidas, convertendo maior produtividade em melhorias qualitativas de bem-estar social.',
      rubric: [
        'Diferenciou corretamente as três funções de Musgrave (Alocativa = falhas de mercado/bens públicos; Distributiva = equidade via tributos/transferências; Estabilizadora = emprego e inflação no nível macro).',
        'Explicou a resposta anticíclica ao hiato recessivo distinguindo estabilizadores automáticos (IR progressivo, seguro-desemprego, sem defasagem legislativa) de política fiscal/monetária discricionária.',
        'Mostrou que políticas de demanda em pleno emprego geram pressão inflacionária sem mover a capacidade física Y*.',
        'Caracterizou a promoção do desenvolvimento econômico como expansão estrutural da oferta potencial (infraestrutura, capital humano, instituições) associada a ganhos qualitativos de qualidade de vida.',
      ],
    },
  ],
  misconceptionIds: ['m-musgrave-estabilizacao-micro', 'm-crescimento-igual-desenvolvimento'],
  brazilCase: {
    title: 'Brasil: estabilização sob Metas de Inflação e o gargalo da infraestrutura',
    period: '1999–2025',
    paragraphs: [
      'Na função estabilizadora, o Brasil consolidou desde 1999 o tripé macroeconômico (regime de Metas de Inflação gerido pelo CMN/Copom, câmbio flutuante e regras de responsabilidade fiscal — LRF de 2000 e Regime Fiscal Sustentável da LC 200/2023). A partir de 2025, o país adotou a meta contínua de inflação (IPCA) de 3,0% ao ano, com intervalo de tolerância de ±1,5 p.p., reforçando o horizonte de ancoragem monetária.',
      'Durante choques severos como a pandemia de 2020, a função estabilizadora e a rede de proteção social evitaram um colapso maior da renda doméstica, mas a experiência recente também evidenciou o custo de impulsos fiscais em economia próxima ao pleno emprego: com o mercado de trabalho aquecido em 2024–2025, o Banco Central precisou manter juros reais elevados para reconduzir as expectativas à meta.',
      'Já na promoção do desenvolvimento de longo prazo, o principal entrave estrutural brasileiro permanece sendo o baixo investimento total em infraestrutura (público + privado via concessões): cerca de 2,1% a 2,2% do PIB na última década, abaixo dos mais de 4,3% do PIB estimados pela ABDIB e pelo IPEA como necessários apenas para modernizar a matriz logística, energética e de saneamento e destravar o crescimento do PIB potencial Y*.',
    ],
    facts: [
      {
        metric: '3,0% (±1,5 p.p.)',
        label: 'Meta contínua de inflação (IPCA) definida pelo CMN e perseguida pelo BCB',
        source: 'CMN / Banco Central do Brasil',
        date: '2025',
      },
      {
        metric: '~2,2% do PIB',
        label: 'Investimento total anual em infraestrutura no Brasil (público + concessões privadas)',
        source: 'ABDIB / STN',
        date: '2024',
      },
      {
        metric: '4,3% do PIB',
        label: 'Patamar estimado necessário em infraestrutura para eliminar gargalos e acelerar Y*',
        source: 'ABDIB / IPEA',
        date: '2024',
      },
    ],
    takeaway:
      'Sem coordenação fiscal-monetária a estabilização exige juros reais punitivos, e sem elevar o investimento público e privado regulado em infraestrutura e educação o PIB potencial brasileiro cresce devagar.',
  },
  feynman: {
    prompt:
      'Explique com suas próprias palavras as três funções econômicas do governo de Musgrave, como a política anticíclica funciona na recessão e no boom, e por que infraestrutura gera desenvolvimento sem a mesma pressão inflacionária do gasto corrente.',
    keyPoints: [
      { id: 'l19-fp-1', text: 'Diferenciei claramente as funções Alocativa, Distributiva e Estabilizadora de Musgrave.' },
      { id: 'l19-fp-2', text: 'Expliquei a transição histórica até o Estado Regulador e o sentido da Lei de Wagner.' },
      { id: 'l19-fp-3', text: 'Mostrei como estabilizadores automáticos e política fiscal/monetária anticíclica fecham hiatos recessivos e inflacionários.' },
      { id: 'l19-fp-4', text: 'Expliquei por que investir em infraestrutura e capital humano desloca Y* para a direita sem gerar espiral inflacionária.' },
      { id: 'l19-fp-5', text: 'Distingui crescimento econômico (aumento do PIB) de desenvolvimento econômico (qualidade de vida e instituições).' },
    ],
    commonPitfalls: [
      { id: 'l19-pit-1', text: 'Evitei classificar regulação microeconômica de monopólio ou provisão de bens públicos como “função estabilizadora”.' },
      { id: 'l19-pit-2', text: 'Evitei tratar crescimento do PIB e desenvolvimento econômico como sinônimos perfeitos.' },
    ],
  },
  summary: [
    'O papel do Estado evoluiu até o Estado Regulador; na tríade de Musgrave, a função Alocativa corrige falhas micro, a Distributiva promove equidade e a Estabilizadora suaviza ciclos de emprego e inflação.',
    'Na função estabilizadora, estabilizadores automáticos, política fiscal anticíclica e juros reais do Banco Central atuam em sentido oposto ao ciclo para zerar o hiato do produto (Y − Y*).',
    'Estímulos de demanda não movem a capacidade física no pleno emprego: promover o desenvolvimento econômico exige investimentos em infraestrutura, capital humano, inovação e instituições que expandam Y* e o bem-estar social.',
  ],
};
