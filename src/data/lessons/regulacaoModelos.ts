import type { LessonData } from '../lessonTypes';
import { DEFAULT_NATURAL_MONOPOLY_PARAMS as BASE } from '@/engine/models/naturalMonopolyRegulation';

export const REGULACAO_MODELOS: LessonData = {
  slug: 'regulacao-monopolio-price-cap',
  domain: 'regulacao',
  modelId: 'natural-monopoly-regulation',
  illustrativeNotice:
    'Exemplo ilustrativo de concessão de rede (distribuição elétrica / saneamento): demanda P = 100 − Q (mil conexões), custo fixo irrecuperável CF = R$ 700 mil e custo marginal base CMg = R$ 20/conexão.',
  youWillLearn: [
    'O Estado Regulador (Art. 174 CF/88) e a arquitetura institucional das Agências Reguladoras (Lei 13.848/2019 e AIR)',
    'Subaditividade de custos no monopólio natural e por que o First-Best (P = CMg) gera déficit financeiro',
    'Teoria Econômica da Regulação / Captura (Stigler-Peltzman) e o problema Agente-Principal (seleção adversa e risco moral)',
    'Regulação pelo Custo do Serviço / Taxa Interna de Retorno (TIR) e a sobrecapitalização do Efeito Averch-Johnson',
    'Regulação por incentivos — Price-Cap (IPCA − X), Yardstick Competition (Shleifer) e competição pelo mercado (Demsetz)',
  ],
  prediction: {
    id: 'pred-l20-inicial',
    question:
      'Uma distribuidora de energia elétrica é um monopólio natural (altíssimo custo fixo da rede de cabos e transformadores e baixo custo marginal por cliente conectado). Se a agência reguladora obrigar a empresa a cobrar exatamente o preço de concorrência perfeita (P = Custo Marginal), o que acontecerá?',
    options: [
      {
        id: 'a',
        label: 'O peso morto cai a zero, mas a concessionária terá prejuízo porque o Custo Médio é maior que o Custo Marginal — exigindo subsídio público ou outra regra tarifária.',
        correct: true,
        whyWrong: '',
        reasoning:
          'Com economias de escala em toda a faixa relevante da demanda, o Custo Médio (CMe = CF/Q + CMg) fica sempre acima do CMg. Cobrar P = CMg cobre apenas o custo variável, deixando todo o custo fixo da rede descoberto.',
      },
      {
        id: 'b',
        label: 'A concessionária atingirá lucro econômico zero e continuará investindo normalmente sem necessidade de subsídio.',
        correct: false,
        whyWrong:
          'Lucro econômico zero ocorre quando P = CMe (regulação pelo custo do serviço), e não quando P = CMg.',
        reasoning:
          'Confundir P = CMg (concorrência perfeita com custos marginais crescentes) com o monopólio natural (custos médios decrescentes) é a pegadinha número um em provas de agências reguladoras.',
      },
      {
        id: 'c',
        label: 'O peso morto aumentará para o nível máximo, pois consumidores serão excluídos da rede.',
        correct: false,
        whyWrong:
          'Em P = CMg a quantidade consumida é a máxima socialmente eficiente (First-Best), eliminando totalmente o peso morto.',
        reasoning:
          'O obstáculo ao First-Best no monopólio natural não é alocativo, e sim de sustentabilidade econômico-financeira da firma.',
      },
    ],
  },
  eli5: {
    analogy: [
      'Imagine que puxar uma rede de água tratada até um bairro custa milhões em canos subterrâneos: não faz sentido três empresas rasgarem a mesma rua para instalar três canos paralelos.',
      'Mas, se uma única empresa fica sozinha sem fiscalização, ela cobra caríssimo e deixa metade das casas sem água.',
      'Se a agência reguladora disser “some todas as suas notas fiscais que eu garanto 10% de lucro em cima” (modelo Custo do Serviço/TIR), a empresa compra equipamentos banhados a ouro e não se esforça para economizar.',
      'Já no modelo Price-Cap (IPCA − X), a agência crava um teto justo que cai um pouquinho em termos reais a cada ano: se a empresa descobrir um jeito inteligente de gastar menos mantendo a qualidade, ela fica com o lucro extra até a próxima revisão!',
      'Assim, a empresa corre atrás da eficiência por interesse próprio e, na revisão seguinte, divide essa produtividade com o consumidor em tarifas menores.',
    ],
    technical: [
      'No Brasil, o Estado Regulador estrutura-se nos Arts. 174 e 175 da CF/88 e na Lei Geral das Agências Reguladoras (Lei 13.848/2019), que dota as autarquias especiais de autonomia decisória e financeira, mandatos fixos não coincidentes, quarentena e Análise de Impacto Regulatório (AIR) para oferecer compromisso crível contra oportunismo político e mitigar o risco de captura regulatória apontado por Stigler (1971) e Peltzman (1976).',
      'Um monopólio natural caracteriza-se pela subaditividade estrita da função custo — C(∑q_i) < ∑C(q_i) —, tipicamente oriunda de elevados custos fixos irrecuperáveis (sunk costs) que tornam o CMe decrescente e superior ao CMg. Como o First-Best (P = CMg) gera déficit igual ao custo fixo, recorre-se a soluções Second-Best sob assimetria de informação entre a Agência (Principal) e a Concessionária (Agente), sujeitas a seleção adversa (custos ocultos) e risco moral (esforço oculto, Laffont & Tirole).',
      'Enquanto a regulação tradicional pela Taxa Interna de Retorno / Custo do Serviço (P = CMe) tem baixo poder de incentivo e induz sobrecapitalização quando a taxa permitida excede o custo de capital (Efeito Averch-Johnson, 1962), a regulação por incentivos Price-Cap (IPCA − X, Littlechild, 1983) desvincula a tarifa do custo próprio entre revisões, estimulando cortes de custos — devendo ser combinada com metas rígidas de qualidade e Yardstick Competition (regulação por comparação de Shleifer, 1985).',
    ],
    formula: 'TIR (Second-Best): P = CMe   |   Price-Cap: P_t = P_{t−1} · (1 + IPCA − X)',
  },
  steps: [
    {
      number: 1,
      shortLabel: 'Estado Regulador',
      tag: 'CONTEXTO',
      title: 'Estado Regulador e Agências Reguladoras (CF/88 e Lei 13.848/19)',
      body: [
        'Pelo Art. 174 da CF/88, o Estado atua como agente normativo e regulador da economia, delegando serviços públicos de infraestrutura mediante licitação de concessão ou permissão (Art. 175).',
        'Para viabilizar investimentos privados de longo prazo com altos custos afundados, criaram-se as Agências Reguladoras (autarquias em regime especial, Lei 13.848/2019): sem subordinação hierárquica aos ministérios, com mandatos fixos não coincidentes e quarentena.',
        'A boa governança exige Análise de Impacto Regulatório (AIR) prévia, consultas públicas transparentes e separação clara entre formular políticas públicas (Poder Executivo/Ministérios) e regular tecnicamente contratos (Agências).',
      ],
      keyIdea: {
        label: 'AUTONOMIA E CREDIBILIDADE',
        text: 'A independência técnica da agência resolve o problema de inconsistência temporal: protege o usuário contra abuso tarifário e o investidor contra populismo tarifário.',
      },
      unlocksLearnIndex: 0,
      params: { ...BASE, regime: 0 },
      visibility: {
        mode: 'actors-only',
      },
    },
    {
      number: 2,
      shortLabel: 'Monopólio livre',
      tag: 'DESEQUILÍBRIO',
      title: 'Subaditividade de custos e monopólio natural sem regulação',
      body: [
        'Redes de energia, água e ferrovias são monopólios naturais porque exibem subaditividade de custos: uma única rede atende toda a cidade a custo total menor do que duas redes duplicadas (CF = R$ 700 mil e CMe sempre acima de CMg = R$ 20).',
        'Sem regulação (regime = 0), a concessionária maximiza lucro igualando RMg = CMg: atende apenas Q = 40 mil conexões e cobra tarifa abusiva de P = R$ 60,00.',
        'A firma extrai lucro extraordinário de R$ 900 mil (acima do CMe de R$ 37,50) e impõe à sociedade um peso morto de R$ 800 mil, deixando dezenas de milhares de famílias fora da rede.',
      ],
      changes: [
        { kind: 'add', text: 'Monopólio livre: P = R$ 60,00 | Q = 40 mil conexões' },
        { kind: 'add', text: 'Lucro = R$ 900 mil | Peso morto = R$ 800 mil' },
      ],
      params: { ...BASE, regime: 0 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
      },
    },
    {
      number: 3,
      shortLabel: 'First-Best',
      tag: 'CONCEITO',
      title: 'O dilema do First-Best: por que P = CMg exige subsídio',
      body: [
        'Se a agência impuser a regra competitiva First-Best (P = CMg = R$ 20,00), a quantidade atendida dobra para 80 mil conexões e o peso morto cai exatamente a zero!',
        'Porém, em Q = 80 mil o Custo Médio é CMe = 700/80 + 20 = R$ 28,75 > R$ 20,00: a concessionária sofre um déficit de −R$ 700 mil (exatamente o custo fixo da rede).',
        'Como cobrir esse rombo com subsídios permanentes do Tesouro exige tributos distorcivos e disputa orçamentária, os reguladores recorrem a tarifas Second-Best autofinanciadas.',
      ],
      predictionGate: {
        id: 'pred-l20-firstbest',
        question:
          'Antes de ver no gráfico: ao forçar a tarifa do monopólio natural para o nível First-Best (P = CMg = R$ 20), qual será o resultado financeiro da concessionária?',
        options: [
          {
            id: 'a',
            label: 'Prejuízo de −R$ 700 mil (igual ao custo fixo), pois em economias de escala P = CMg fica abaixo do Custo Médio.',
            correct: true,
            whyWrong: '',
            reasoning:
              'A receita (20 × 80 = 1.600) paga exatamente o custo variável (20 × 80 = 1.600), mas deixa 100% do custo fixo (700) descoberto.',
          },
          {
            id: 'b',
            label: 'Lucro normal zero, exatamente como ocorre na concorrência perfeita de longo prazo.',
            correct: false,
            whyWrong:
              'Na concorrência perfeita, P = CMg coincide com o mínimo do CMe; no monopólio natural, o CMe ainda está caindo e situa-se acima do CMg.',
            reasoning:
              'Sem subsídio ou tarifa em duas partes, nenhuma empresa privada aceitaria operar em P = CMg.',
          },
          {
            id: 'c',
            label: 'Lucro positivo menor que R$ 900 mil, graças ao dobro de clientes atendidos.',
            correct: false,
            whyWrong:
              'Vender o dobro de unidades cobrando apenas o custo marginal de cada unidade gera margem de contribuição zero para pagar a infraestrutura fixa.',
            reasoning:
              'Mais volume com margem unitária zero não reduz o déficit do custo fixo.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: 'Tarifa First-Best: R$ 60,00 → R$ 20,00 (Q: 40 → 80 mil)' },
        { kind: 'change', text: 'Peso morto: R$ 800 → R$ 0 mil | Déficit: −R$ 700 mil' },
      ],
      unlocksLearnIndex: 1,
      params: { ...BASE, regime: 1 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, regime: 0 },
        ghostLabel: 'Monopólio',
      },
    },
    {
      number: 4,
      shortLabel: 'Captura',
      tag: 'CONCEITO',
      title: 'Interesse Público vs. Teoria da Captura (Stigler-Peltzman)',
      body: [
        'Enquanto a visão tradicional do Interesse Público supunha um regulador benevolente corrigindo falhas sem atritos, George Stigler (1971) e Sam Peltzman (1976) formularam a Teoria Econômica da Regulação (Teoria da Captura).',
        'Pela lógica da ação coletiva (Mancur Olson), poucas empresas reguladas têm ganhos concentrados e altíssima capacidade técnica e política de lobby, ao passo que milhões de usuários enfrentam custos individuais difusos para se organizar.',
        'Como resultado, a regulação corre o risco de ser capturada pelas incumbentes (barreiras à entrada, tarifas infladas, “porta giratória”) — razão pela qual quarentena, transparência, AIR e colegialidade são vitais.',
      ],
      selfExplain: {
        question:
          'Por que uma agência reguladora pode sofrer “captura” pelas empresas do setor mesmo quando todos os diretores são honestos e não há corrupção?',
        hint: 'Porque existe captura informacional e cognitiva: quando só as concessionárias enviam dados detalhados e pareceres sofisticados às consultas públicas e consumidores dispersos não participam, a visão técnica do setor passa a dominar as decisões.',
      },
      params: { ...BASE, regime: 0 },
      visibility: {
        mode: 'actors-only',
      },
    },
    {
      number: 5,
      shortLabel: 'Agente-Principal',
      tag: 'CONCEITO',
      title: 'Assimetria de informação: o problema Agente-Principal',
      body: [
        'Na Nova Economia da Regulação (Laffont & Tirole), a Agência é o Principal e a Concessionária é o Agente, que detém informação privada superior sobre sua tecnologia e seus custos reais.',
        'Surgem duas falhas clássicas: seleção adversa (informação oculta ex-ante — a firma exagera a previsão de custos para obter tarifa inicial mais alta) e risco moral (ação oculta ex-post — baixo esforço gerencial para cortar desperdícios).',
        'Todo desenho regulatório precisa arbitrar o trade-off entre extração de renda informacional (não deixar lucro excessivo) e incentivo à eficiência produtiva (premiar quem reduz custos).',
      ],
      keyIdea: {
        label: 'SELEÇÃO ADVERSA VS. RISCO MORAL',
        text: 'Seleção adversa = esconder o verdadeiro tipo/custo antes da fixação contratual; Risco moral = relaxar o esforço de gestão depois que a regra tarifária está assinada.',
      },
      unlocksLearnIndex: 2,
      params: { ...BASE, regime: 2, averchJohnsonPadding: 0 },
      visibility: {
        mode: 'actors-only',
      },
    },
    {
      number: 6,
      shortLabel: 'TIR / Custo',
      tag: 'EQUILÍBRIO',
      title: 'Regulação pelo Custo do Serviço / Taxa Interna de Retorno (TIR)',
      body: [
        'No modelo clássico de Custo do Serviço ou TIR (regime = 2), a agência contabiliza despesas operacionais e remunera o capital investido fixando a tarifa exatamente no Custo Médio (P = CMe).',
        'Com custos eficientes (CMg = R$ 20), o cruzamento entre Demanda e CMe ocorre em P = R$ 30,00 e Q = 70 mil conexões: a firma tem equilíbrio econômico-financeiro (lucro econômico zero, sem subsídio) e o peso morto despenca de R$ 800 mil para R$ 50 mil!',
        'Por garantir a recuperação integral dos custos, a TIR reduz o risco de capital em setores novos, mas constitui um contrato de baixíssimo poder de incentivo.',
      ],
      changes: [
        { kind: 'change', text: 'Regime: Custo do Serviço / TIR (P = CMe)' },
        { kind: 'change', text: 'Tarifa: R$ 30,00 | Q: 70 mil | Resultado: R$ 0 | Peso morto: R$ 50 mil' },
      ],
      params: { ...BASE, regime: 2, averchJohnsonPadding: 0 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, regime: 0 },
        ghostLabel: 'Monopólio',
      },
    },
    {
      number: 7,
      shortLabel: 'Averch-Johnson',
      tag: 'DESEQUILÍBRIO',
      title: 'A patologia da TIR: Efeito Averch-Johnson e inchaço de custos',
      body: [
        'Harvey Averch e Leland Johnson (1962) demonstraram que, quando a taxa de retorno regulatória permitida supera o custo de oportunidade do capital, a firma substitui trabalho por capital em excesso (sobrecapitalização ou gold-plating) para inflar a Base de Remuneração Regulatória.',
        'Somado ao risco moral (falta de empenho em cortar despesas, adicionando +R$ 6 por unidade), o custo marginal efetivo sobe de R$ 20 para R$ 26, deslocando toda a curva CMe para cima.',
        'Como a regra TIR garante P = CMe, todo o desperdício é repassado à conta do usuário: a tarifa encarece de R$ 30,00 para R$ 37,13 e o acesso encolhe para 62,9 mil conexões.',
      ],
      changes: [
        { kind: 'change', text: 'Sobrecapitalização / ineficiência sob TIR: +R$ 6,00/un.' },
        { kind: 'change', text: 'Tarifa repassada sobe: R$ 30,00 → R$ 37,13 | Q cai: 70 → 62,9 mil' },
      ],
      selfExplain: {
        question:
          'Por que sob regulação pura pelo Custo do Serviço (TIR) a concessionária não ganha nada se implementar uma inovação trabalhosa que reduza seus custos em 15%?',
        hint: 'Porque na revisão contábil o regulador constata que o CMe caiu 15% e reduz a tarifa no mesmo valor para manter P = CMe (lucro extraordinário zero): a firma arca com o esforço e não retém o benefício.',
      },
      unlocksLearnIndex: 3,
      params: { ...BASE, regime: 2, averchJohnsonPadding: 6 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, regime: 2, averchJohnsonPadding: 0 },
        ghostLabel: 'TIR eficiente',
      },
    },
    {
      number: 8,
      shortLabel: 'Price-Cap',
      tag: 'EQUILÍBRIO',
      title: 'Regulação por incentivos: Price-Cap (IPCA − X)',
      body: [
        'Criado por Stephen Littlechild (1983) nas reformas britânicas, o modelo Price-Cap (RPI − X ou IPCA − X) fixa um preço-teto por um ciclo de 4 a 5 anos, reajustado pela inflação menos um Fator X de produtividade (X = R$ 4 baixa a tarifa de R$ 30 para R$ 26,00, elevando Q a 74 mil).',
        'Como a tarifa fica desvinculada do custo realizado durante o ciclo (alto poder de incentivo), a concessionária é residual claimant: ao inovar e cortar seu CMg de R$ 20 para R$ 15, ela conquista lucro positivo de +R$ 114 mil enquanto o consumidor já paga menos!',
        'Cuidado com o efeito colateral: para impedir que a empresa reduza custos precarizando a manutenção, o Price-Cap exige fiscalização rigorosa e multas vinculadas a indicadores de qualidade do serviço.',
      ],
      predictionGate: {
        id: 'pred-l20-pricecap',
        question:
          'Sob regulação Price-Cap (IPCA − X), a tarifa máxima fica travada em R$ 26,00 durante o ciclo tarifário independentemente do gasto da firma. Qual comportamento isso induz na concessionária?',
        options: [
          {
            id: 'a',
            label: 'Forte esforço de eficiência produtiva para reduzir custos, mas risco de queda na qualidade caso a agência não monitore indicadores técnicos.',
            correct: true,
            whyWrong: '',
            reasoning:
              'Como cada real poupado aumenta diretamente o lucro da concessionária até a próxima revisão periódica, o incentivo à redução de custos é máximo — exigindo regulação de qualidade em paralelo.',
          },
          {
            id: 'b',
            label: 'Sobrecapitalização exagerada (Efeito Averch-Johnson) para aumentar artificialmente a tarifa durante o ciclo.',
            correct: false,
            whyWrong:
              'O Efeito Averch-Johnson é típico da regulação pela TIR; no Price-Cap, comprar capital ocioso apenas reduz o lucro da própria empresa, pois o teto tarifário não sobe.',
            reasoning:
              'Desvincular o preço do custo contábil elimina o incentivo ao gold-plating.',
          },
          {
            id: 'c',
            label: 'Repasse automático e imediato de qualquer ineficiência gerencial para a fatura mensal do consumidor.',
            correct: false,
            whyWrong:
              'No Price-Cap, o risco de custos gerenciáveis fica com a concessionária durante o ciclo tarifário.',
            reasoning:
              'Se os custos gerenciáveis da firma subirem por má gestão, sua margem encolhe sem poder furar o teto P_cap.',
          },
        ],
      },
      changes: [
        { kind: 'change', text: 'Price-Cap (Fator X = R$ 4): Tarifa cai para R$ 26,00 | Q sobe a 74 mil' },
        { kind: 'change', text: 'Incentivo corta CMg: R$ 20 → R$ 15 | Lucro por eficiência: +R$ 114 mil' },
      ],
      params: { ...BASE, regime: 3, xFactor: 4, efficiencyGain: 5 },
      visibility: {
        mode: 'split',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
        ghostParams: { ...BASE, regime: 2, averchJohnsonPadding: 0 },
        ghostLabel: 'TIR',
      },
    },
    {
      number: 9,
      shortLabel: 'Yardstick e Demsetz',
      tag: 'CONCEITO',
      title: 'Yardstick Competition (Shleifer) e Leilão de Demsetz',
      body: [
        'Como calibrar a revisão tarifária e o Fator X sem cair na seleção adversa? Pela Yardstick Competition (Regulação por Comparação, Shleifer, 1985), a tarifa da empresa A é baseada no custo eficiente de distribuidoras comparáveis B, C e D (ou empresa de referência), preservando o incentivo de eficiência!',
        'Já Harold Demsetz (1968) propôs substituir a competição no mercado pela competição pelo mercado (franchise bidding): leiloar a concessão a quem ofertar a menor tarifa ao usuário, extraindo a renda monopolista ex-ante.',
        'Em concessões longas (25–30 anos), porém, contratos são incompletos: choques tecnológicos, novos investimentos e fiscalização de qualidade impedem que o leilão inicial dispense a regulação contínua da agência.',
      ],
      keyIdea: {
        label: 'QUEBRANDO A ASSIMETRIA',
        text: 'No Yardstick de Shleifer, se todas as firmas tentam reduzir custos abaixo da média do setor, a competição virtual revela o verdadeiro custo eficiente sem punir individualmente quem inovou primeiro.',
      },
      unlocksLearnIndex: 4,
      params: { ...BASE, regime: 3, xFactor: 4, efficiencyGain: 5 },
      visibility: {
        mode: 'chart-only',
        showDemand: true,
        showSupply: true,
        showEquilibrium: true,
        showSurplus: true,
      },
    },
    {
      number: 10,
      shortLabel: 'Síntese',
      tag: 'FÓRMULA',
      title: 'Comparativo final dos regimes regulatórios',
      body: [
        'Compare toda a trajetória: Monopólio Livre (P = R$ 60, peso morto R$ 800 mil), First-Best (P = R$ 20, déficit −R$ 700 mil), TIR pura (P = R$ 30, vulnerável ao Efeito Averch-Johnson de R$ 37,13) e Price-Cap (P = R$ 26 com CMg reduzido a R$ 15).',
        'Na fronteira regulatória mundial e brasileira, modelos híbridos combinam leilão de entrada (Demsetz), teto tarifário com Fator X (Price-Cap), benchmarking comparativo (Yardstick) e incentivos financeiros de qualidade.',
        'Alterne o seletor de regime (0 a 3) e teste diferentes valores de Fator X e ganho de eficiência na etapa “Brinque”.',
      ],
      selfExplain: {
        question:
          'O que aconteceria se a agência reguladora confiscasse 100% do lucro de eficiência imediatamente no meio do ciclo do Price-Cap (efeito catraca / ratchet effect)?',
        hint: 'A concessionária perceberia que o Price-Cap virou uma TIR disfarçada: perderia a confiança no contrato e deixaria de se esforçar para revelar reduções futuras de custos.',
      },
      params: { ...BASE, regime: 3, xFactor: 4, efficiencyGain: 5 },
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
      'Mude o Modelo Regulatório de 0 (Monopólio Livre) até 3 (Price-Cap) e observe o salto no atendimento, na tarifa, no peso morto e no resultado financeiro da concessionária.',
    sliders: [
      {
        param: 'regime',
        label: 'Regime (0=Livre, 1=CMg, 2=TIR, 3=Price-Cap)',
        min: 0,
        max: 3,
        step: 1,
        help: 'Alterna entre ausência de regulação, First-Best deficitário, Custo do Serviço e Preço-Teto.',
        role: 'neutral',
      },
      {
        param: 'fixedCost',
        label: 'Custo fixo da rede (CF)',
        min: 400,
        max: 1100,
        step: 50,
        unit: 'mil',
        help: 'Quanto maior o custo fixo afundado, mais acentuada é a subaditividade (CMe acima de CMg).',
        role: 'supply',
      },
      {
        param: 'averchJohnsonPadding',
        label: 'Inchaço Averch-Johnson (na TIR = 2)',
        min: 0,
        max: 12,
        step: 1,
        unit: 'R$',
        help: 'Simula sobrecapitalização e baixa eficiência operacional repassadas à tarifa no regime 2.',
        role: 'supply',
      },
      {
        param: 'xFactor',
        label: 'Fator X de produtividade (no Price-Cap = 3)',
        min: 0,
        max: 10,
        step: 1,
        unit: 'R$',
        help: 'Redução real do teto tarifário repassando ganhos de produtividade aos usuários.',
        role: 'demand',
      },
      {
        param: 'efficiencyGain',
        label: 'Redução de custo por eficiência (no Price-Cap = 3)',
        min: 0,
        max: 10,
        step: 1,
        unit: 'R$',
        help: 'Queda endógena do CMg induzida pelo alto poder de incentivo do Price-Cap.',
        role: 'supply',
      },
    ],
  },
  fading: {
    worked: {
      scenario:
        'Uma distribuidora opera em monopólio natural com demanda inversa P = 100 − Q (Q em mil conexões), custo fixo CF = 700 (R$ mil) e custo marginal constante CMg = R$ 20. Compare o preço e o lucro entre (1) Monopólio sem regulação e (2) Tarifação First-Best (P = CMg).',
      steps: [
        {
          label: '1. Equilíbrio do Monopólio Livre (RMg = CMg)',
          detail: 'Com P = 100 − Q, RMg = 100 − 2Q. Igualando 100 − 2Q = 20 ⇒ Q = 40 mil e P = R$ 60. Receita = 2.400; CT = 700 + 20×40 = 1.500.',
          result: 'P = R$ 60,00 | Lucro = +R$ 900 mil (Peso morto = R$ 800 mil)',
        },
        {
          label: '2. Tarifação First-Best (P = CMg)',
          detail: 'Fixando P = R$ 20 ⇒ Q = 100 − 20 = 80 mil. Receita = 1.600; CT = 700 + 20×80 = 2.300.',
          result: 'P = R$ 20,00 | Déficit = −R$ 700 mil (Peso morto = R$ 0)',
        },
      ],
    },
    guided: {
      scenario:
        'Com lacunas: para a mesma concessionária (P = 100 − Q, CF = 700, CMg = 20), a agência testa primeiro a regulação pela TIR (P = CMe), que atende Q = 70 mil conexões. Depois migra para Price-Cap aplicando um Fator X = R$ 4,00 sobre a tarifa da TIR. Complete:',
      gaps: [
        {
          id: 'l20-g1',
          promptBefore: 'Na regulação pela TIR (P = CMe) com Q = 70 mil, a tarifa de equilíbrio financeiro CMe = 700/70 + 20 é de R$ ',
          promptAfter: ' por conexão.',
          answer: '30',
          accepted: ['30', '30,00', '30.00'],
          hint: '700 dividido por 70 é 10; some ao CMg de 20.',
        },
        {
          id: 'l20-g2',
          promptBefore: 'No Price-Cap, descontando o Fator X = R$ 4 da tarifa base de R$ 30, o teto tarifário cai para R$ ',
          promptAfter: ' (elevando o atendimento para 74 mil conexões).',
          answer: '26',
          accepted: ['26', '26,00', '26.00'],
          hint: '30 menos 4.',
        },
      ],
    },
    independent: {
      scenario:
        'Sua vez: uma concessionária sob Price-Cap tem teto tarifário fixado em P = R$ 25,00 (na demanda P = 100 − Q, atendendo Q = 75 mil conexões e gerando Receita Total de R$ 1.875 mil). Seu custo fixo é CF = 600 (R$ mil) e, motivada pelo incentivo do Price-Cap, ela reduziu seu custo marginal de R$ 20 para CMg = R$ 15. Calcule:',
      questionPrice: 'Custo Total da concessionária após o corte de custos (em R$ mil)',
      expectedPrice: 1725,
      questionQty: 'Lucro obtido pela eficiência produtiva no ciclo (em R$ mil)',
      expectedQty: 150,
      solutionSteps: [
        'Quantidade e Receita no teto P = R$ 25: Q = 100 − 25 = 75 mil ⇒ Receita Total = 25 × 75 = R$ 1.875 mil.',
        'Custo Total com CMg eficiente de R$ 15: CT = 600 + 15 × 75 = 600 + 1.125 = R$ 1.725 mil.',
        'Lucro retido pela eficiência: Π = 1.875 − 1.725 = R$ 150 mil (produtividade que alimentará o Fator X em favor do consumidor na revisão seguinte).',
      ],
    },
  },
  quiz: [
    {
      id: 'l20-q01',
      kind: 'mcq',
      topic: 'Estado Regulador e Agências Reguladoras',
      source: 'CEBRASPE — ANATEL (Especialista em Regulação)',
      prompt:
        'À luz do Art. 174 da Constituição Federal de 1988 e da Lei Geral das Agências Reguladoras (Lei nº 13.848/2019), o desenho institucional das agências reguladoras federais brasileiras fundamenta-se na busca de credibilidade regulatória e insulamento técnico. Assinale a opção correta sobre esse arranjo institucional.',
      options: [
        {
          id: 'a',
          label: 'As agências reguladoras são autarquias de natureza especial subordinadas hierarquicamente aos ministérios setoriais, que podem rever de ofício suas decisões tarifárias.',
          correct: false,
          whyWrong:
            'Não há subordinação hierárquica entre agência reguladora e ministério, apenas vinculação administrativa para fins de supervisão finalística; ministérios não têm competência recursal para reformar mérito técnico regulatório.',
          reasoning:
            'A ausência de subordinação hierárquica (Art. 3º da Lei 13.848/2019) é pilar essencial da autonomia decisória.',
        },
        {
          id: 'b',
          label: 'A natureza especial das agências caracteriza-se por ausência de tutela ou subordinação hierárquica, autonomia funcional, decisória, administrativa e financeira, investidura a termo de seus dirigentes com mandatos não coincidentes e obrigatoriedade prévia de Análise de Impacto Regulatório (AIR) para atos normativos de interesse geral.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Reúne com precisão os elementos legais (Arts. 3º e 6º da Lei 13.848/2019 e Lei 9.986/2000) que garantem estabilidade regulatória e qualidade normativa.',
        },
        {
          id: 'c',
          label: 'Cabe exclusivamente às agências reguladoras formular as políticas públicas nacionais de longo prazo de cada setor, restando aos ministérios apenas fiscalizar contratos.',
          correct: false,
          whyWrong:
            'Os papéis estão invertidos: a formulação de políticas públicas e diretrizes estratégicas compete ao Poder Executivo central (Ministérios/Conselhos), enquanto a regulação, normatização técnica e fiscalização contratual cabem às agências.',
          reasoning:
            'A separação entre policy-making (ministério) e regulação técnica (agência) evita conflitos de interesse.',
        },
        {
          id: 'd',
          label: 'Para estimular a troca de experiências com o mercado, ex-dirigentes de agências reguladoras estão dispensados de período de quarentena ao encerrarem seus mandatos.',
          correct: false,
          whyWrong:
            'A legislação brasileira impõe quarentena (impedimento de 6 meses, nos termos da Lei 9.986/2000 e Lei 12.813/2013) para atuar no setor regulado, mitigando o risco da “porta giratória”.',
          reasoning:
            'A quarentena é instrumento clássico de prevenção à captura regulatória.',
        },
      ],
    },
    {
      id: 'l20-q02',
      kind: 'mcq',
      topic: 'Monopólio Natural e Subaditividade de Custos',
      source: 'FGV — Agências Reguladoras (Economista)',
      prompt:
        'Na teoria moderna da organização industrial e da regulação econômica (Baumol, Panzar & Willig), a condição necessária e suficiente para que uma indústria seja tecnicamente classificada como um monopólio natural para determinado nível de demanda é:',
      options: [
        {
          id: 'a',
          label: 'a existência exclusiva de patentes legais perpétuas concedidas pelo Estado a uma empresa estatal.',
          correct: false,
          whyWrong:
            'Patentes ou exclusividades legais criam monopólios legais/institucionais, não monopólios naturais tecnológicos.',
          reasoning:
            'O monopólio natural decorre da estrutura física e tecnológica da função custo em relação ao tamanho do mercado.',
        },
        {
          id: 'b',
          label: 'a subaditividade estrita da função custo na faixa relevante de demanda, isto é, o custo total de uma única firma produzir toda a quantidade demandada é menor do que a soma dos custos de duas ou mais firmas dividirem essa produção.',
          correct: true,
          whyWrong: '',
          reasoning:
            'A subaditividade estrita C(Q) < C(q_1) + ... + C(q_k) é a definição formal exata de monopólio natural (tanto uniproduto quanto multiproduto, sendo economias de escala condição suficiente no caso uniproduto).',
        },
        {
          id: 'c',
          label: 'a presença de custos marginais fortemente crescentes e superiores ao custo médio desde a primeira unidade produzida.',
          correct: false,
          whyWrong:
            'Custos marginais crescentes acima do custo médio caracterizam deseconomias de escala, ambiente compatível com pulverização competitiva de várias empresas.',
          reasoning:
            'Nos monopólios naturais de rede típicos, o custo fixo é muito alto e o CMe é decrescente e superior ao CMg.',
        },
        {
          id: 'd',
          label: 'a perfeita elasticidade-preço da demanda dos usuários combinada com ausência de custos irrecuperáveis (sunk costs).',
          correct: false,
          whyWrong:
            'Serviços de infraestrutura em monopólio natural costumam ter demanda bastante inelástica (essenciais) e elevados custos afundados.',
          reasoning:
            'Ausência de sunk costs aproximaria o setor de um mercado contestável, reduzindo a necessidade de regulação tarifária estrita.',
        },
      ],
    },
    {
      id: 'l20-q03',
      kind: 'mcq',
      topic: 'Dilema First-Best vs. Second-Best no Monopólio Natural',
      source: 'CEBRASPE — ANTT (Especialista em Regulação)',
      prompt:
        'Considere uma concessionária de serviço público em monopólio natural uniproduto que opera em faixa de economias estritas de escala (Custo Médio continuamente decrescente). Acerca da tarifação pelo custo marginal (First-Best) versus tarifação pelo custo médio (Second-Best), assinale a alternativa correta.',
      options: [
        {
          id: 'a',
          label: 'A tarifação First-Best (P = CMg) maximiza o bem-estar social alocativo (peso morto nulo), mas impõe prejuízo econômico à concessionária porque P = CMg < CMe, exigindo subsídio fiscal ou tarifa em duas partes para ser viável.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Quando o CMe é decrescente, matematicamente o CMg está sempre abaixo do CMe. Logo, cobrar P = CMg gera receita total inferior ao custo total.',
        },
        {
          id: 'b',
          label: 'A tarifação Second-Best (P = CMe) gera exatamente o mesmo peso morto que o monopólio não regulado (RMg = CMg).',
          correct: false,
          whyWrong:
            'Em P = CMe a produção é substancialmente maior e a tarifa muito menor do que no monopólio livre, reduzindo drasticamente o peso morto (no nosso modelo, de R$ 800 mil para R$ 50 mil).',
          reasoning:
            'O ponto P = CMe elimina todo o lucro extraordinário monopolista mantendo viabilidade financeira.',
        },
        {
          id: 'c',
          label: 'A tarifação First-Best (P = CMg) garante lucro extraordinário positivo à concessionária devido à expansão da quantidade demandada.',
          correct: false,
          whyWrong:
            'A margem acima do custo variável é zero em cada unidade (P − CMg = 0), impossibilitando amortizar qualquer fração do custo fixo.',
          reasoning:
            'Sem tarifa fixa de assinatura (tarifa binômia) ou transferência do Tesouro, a firma quebra.',
        },
        {
          id: 'd',
          label: 'O monopólio livre sem regulação atinge automaticamente o equilíbrio Second-Best (P = CMe) por temer a entrada de pequenas empresas.',
          correct: false,
          whyWrong:
            'Com elevados custos afundados (sunk costs) da infraestrutura de rede, o mercado não é perfeitamente contestável e o monopolista livre iguala RMg = CMg, cobrando P > CMe.',
          reasoning:
            'A barreira natural de custos irrecuperáveis impede que a mera ameaça de entrada discipline o monopolista.',
        },
      ],
    },
    {
      id: 'l20-q04',
      kind: 'mcq',
      topic: 'Teoria Econômica da Regulação e Captura (Stigler-Peltzman)',
      source: 'FGV — CADE / SEAE (Economista — Regulação e Concorrência)',
      prompt:
        'Em contraste com a Teoria Normativa do Interesse Público, a Teoria Econômica da Regulação desenvolvida pela Escola de Chicago (George Stigler, 1971; Sam Peltzman, 1976) revolucionou a análise positiva das agências reguladoras ao sustentar que:',
      options: [
        {
          id: 'a',
          label: 'reguladores sempre dispõem de informação perfeita e maximizam imparcialmente a soma dos excedentes, falhando apenas por erros matemáticos involuntários.',
          correct: false,
          whyWrong:
            'Essa premissa ingênua corresponde justamente à versão tradicional da Teoria do Interesse Público criticada por Stigler.',
          reasoning:
            'Stigler introduziu os incentivos políticos e a economia política da busca de rendas (rent-seeking) na análise regulatória.',
        },
        {
          id: 'b',
          label: 'a regulação comporta-se como um bem transacionado na arena política, no qual grupos pequenos e coesos (firmas incumbentes) têm maior incentivo e menor custo de organização para influenciar o regulador em favor de barreiras à entrada e proteção tarifária do que consumidores dispersos.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Stigler mostrou que a indústria frequentemente “demanda” regulação em benefício próprio; Peltzman refinou o modelo mostrando que o regulador equilibra na margem o apoio político entre produtores organizados e consumidores quando tarifas sobem demais.',
        },
        {
          id: 'c',
          label: 'a captura regulatória resume-se exclusivamente ao crime penal de suborno financeiro direto, inexistindo captura informacional, técnica ou cultural.',
          correct: false,
          whyWrong:
            'A literatura moderna destaca que as formas mais comuns de captura são lícitas e sutis: assimetria de estudos técnicos, porta giratória (revolving door) e captura cultural/cognitiva.',
          reasoning:
            'Por isso audiências públicas plurais, AIR e unidades técnicas próprias na agência são essenciais além do controle penal.',
        },
        {
          id: 'd',
          label: 'consumidores individuais sempre dominam completamente as agências reguladoras, forçando tarifas abaixo do custo marginal e levando todas as concessionárias à falência.',
          correct: false,
          whyWrong:
            'Pela lógica de Mancur Olson, milhões de consumidores sofrem com o problema do carona (free-rider), pois o custo individual de contratar advogados e economistas supera o ganho na conta mensal de um único cidadão.',
          reasoning:
            'Associações de defesa do consumidor e conselhos de usuários são criados justamente para contrabalançar essa assimetria de organização.',
        },
      ],
    },
    {
      id: 'l20-q05',
      kind: 'mcq',
      topic: 'Problema Agente-Principal na Regulação',
      source: 'CEBRASPE — ANAC (Especialista em Regulação)',
      prompt:
        'Sob o arcabouço da Teoria dos Contratos e dos Incentivos (Laffont & Tirole), a relação entre a agência reguladora e a empresa concessionária configura um problema Agente-Principal marcado por assimetria de informação. Nesse contexto, assinale a opção que distingue corretamente seleção adversa de risco moral.',
      options: [
        {
          id: 'a',
          label: 'A concessionária é o Principal e a agência reguladora é o Agente; seleção adversa ocorre quando a agência fiscaliza em excesso.',
          correct: false,
          whyWrong:
            'Na relação regulatória, a Agência (representando a sociedade/poder concedente) é o Principal que desenha o contrato, e a Concessionária delegada é o Agente.',
          reasoning:
            'O Agente é sempre a parte que detém a informação privada sobre custos e executa a operação.',
        },
        {
          id: 'b',
          label: 'A seleção adversa decorre de informação oculta ex-ante sobre parâmetros intrínsecos de produtividade e custos da firma, enquanto o risco moral decorre de ação oculta ex-post relativa ao esforço gerencial não observável de redução de custos e manutenção da qualidade.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Definição microeconômica exata: seleção adversa = hidden information (tipo eficiente vs. ineficiente da firma); risco moral = hidden action (esforço de gestão após assinar o contrato).',
        },
        {
          id: 'c',
          label: 'O risco moral ocorre exclusivamente antes da licitação da concessão, e a seleção adversa ocorre apenas após o encerramento do contrato.',
          correct: false,
          whyWrong:
            'A cronologia conceitual está invertida: seleção adversa refere-se à informação privada prévia à fixação dos termos contratuais; risco moral refere-se ao comportamento durante a execução contratual.',
          reasoning:
            'Menus de contratos e leilões combatem seleção adversa; regimes de alto poder de incentivo como Price-Cap combatem risco moral de esforço.',
        },
        {
          id: 'd',
          label: 'Quando há assimetria de informação, a agência consegue simultaneamente extrair 100% da renda informacional da firma eficiente e induzir esforço máximo sem qualquer trade-off.',
          correct: false,
          whyWrong:
            'O teorema central de Laffont e Tirole demonstra que é impossível eliminar toda a renda informacional sem sacrificar incentivos à eficiência produtiva.',
          reasoning:
            'Para que uma firma eficiente revele custos baixos e se esforce, o contrato ótimo precisa deixar-lhe uma parcela de renda informacional.',
        },
      ],
    },
    {
      id: 'l20-q06',
      kind: 'mcq',
      topic: 'Regulação pelo Custo do Serviço / TIR',
      source: 'FGV — ARSESP (Especialista em Regulação e Fiscalização)',
      prompt:
        'A regulação tradicional pelo Custo do Serviço — também denominada regulação pela Taxa Interna de Retorno (TIR) ou Rate-of-Return Regulation — apresenta vantagens e limitações bem estabelecidas na literatura. Assinale a característica inerente a esse regime.',
      options: [
        {
          id: 'a',
          label: 'Possui altíssimo poder de incentivo para corte de despesas operacionais, pois a tarifa permanece fixa mesmo que os custos da concessionária caiam pela metade.',
          correct: false,
          whyWrong:
            'Essa característica pertence ao Price-Cap, e não à regulação pela TIR.',
          reasoning:
            'Na TIR (contrato cost-plus), a tarifa acompanha o custo médio contábil auditado, gerando baixo poder de incentivo.',
        },
        {
          id: 'b',
          label: 'Proporciona elevado grau de segurança econômico-financeira e baixo custo de capital para atrair investimentos pesados, mas oferece fraco incentivo à eficiência produtiva e exige contabilidade regulatória intensiva.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Como custos prudentes são repassados e o retorno sobre a base de ativos é assegurado (P = CMe), o risco para o investidor é reduzido, porém a agência enfrenta enorme ônus de auditar cada custo.',
        },
        {
          id: 'c',
          label: 'Obriga o Tesouro Nacional a transferir subsídios orçamentários anuais equivalentes a 100% do custo fixo da rede.',
          correct: false,
          whyWrong:
            'O regime que exige subsídio igual ao custo fixo é o First-Best (P = CMg); na TIR (P = CMe), a própria receita tarifária cobre integralmente custos variáveis, depreciação e remuneração do capital.',
          reasoning:
            'A autofinanciabilidade é justamente a razão histórica da adoção da TIR como solução Second-Best.',
        },
        {
          id: 'd',
          label: 'Dispensa qualquer cálculo de Base de Remuneração Regulatória (BRR) ou de custo médio ponderado de capital (WACC).',
          correct: false,
          whyWrong:
            'A avaliação da Base de Remuneração Regulatória e da taxa justa de retorno (WACC) é o coração operacional da regulação pelo Custo do Serviço.',
          reasoning:
            'A receita requerida sob TIR é calculada somando OPEX + Depreciação + WACC × BRR.',
        },
      ],
    },
    {
      id: 'l20-q07',
      kind: 'mcq',
      topic: 'Efeito Averch-Johnson',
      source: 'CEBRASPE — ANEEL (Especialista em Regulação de Serviços Públicos de Energia)',
      prompt:
        'Em artigo seminal de 1962, Harvey Averch e Leland Johnson identificaram uma distorção alocativa específica associada à regulação pela Taxa Interna de Retorno (TIR). O chamado Efeito Averch-Johnson ocorre quando:',
      options: [
        {
          id: 'a',
          label: 'a taxa de remuneração regulatória permitida sobre o capital supera o custo real de oportunidade do capital da firma, induzindo-a a adotar uma relação capital/trabalho excessivamente intensiva em capital (sobrecapitalização).',
          correct: true,
          whyWrong: '',
          reasoning:
            'Como o lucro total autorizado é proporcional ao estoque de capital regulatório (BRR), se a taxa permitida s excede o custo do capital r, cada unidade extra de ativo físico gera ganho líquido (s − r) > 0, levando ao gold-plating e ineficiência técnica.',
        },
        {
          id: 'b',
          label: 'o teto tarifário do Price-Cap é fixado abaixo do custo variável médio, levando a concessionária a subinvestir em máquinas e demitir engenheiros.',
          correct: false,
          whyWrong:
            'O Efeito Averch-Johnson é exclusivo da regulação pela taxa de retorno sobre o capital (TIR), e consiste em sobreinvestimento (excesso de capital), não subinvestimento sob Price-Cap.',
          reasoning:
            'Em provas, nunca associe Averch-Johnson ao Price-Cap.',
        },
        {
          id: 'c',
          label: 'duas concessionárias regionais combinam preços em um leilão de Demsetz para dividir o mercado nacional.',
          correct: false,
          whyWrong:
            'Conluio em licitações é prática anticompetitiva de cartel em compras públicas, sem relação com a distorção capital/trabalho de Averch-Johnson.',
          reasoning:
            'Averch-Johnson trata da escolha tecnológica de insumos de um monopólio regulado por TIR.',
        },
        {
          id: 'd',
          label: 'o consumidor reduz drasticamente o consumo de energia elétrica após a instalação de medidores inteligentes com tarifa horária.',
          correct: false,
          whyWrong:
            'Isso descreve resposta da elasticidade-preço da demanda a tarifas dinâmicas (peak-load pricing), e não o Efeito Averch-Johnson.',
          reasoning:
            'O efeito refere-se à função de produção da firma regulada.',
        },
      ],
    },
    {
      id: 'l20-q08',
      kind: 'mcq',
      topic: 'Regulação por Incentivos — Price-Cap (IPCA − X)',
      source: 'CEBRASPE — ANTT (Especialista em Regulação)',
      prompt:
        'No modelo de regulação por preço-teto (Price-Cap, expresso pela regra IPCA − X), amplamente difundido após o Relatório Littlechild no Reino Unido e adotado em diversos setores de infraestrutura no Brasil, o mecanismo de incentivo à eficiência produtiva decorre fundamentalmente:',
      options: [
        {
          id: 'a',
          label: 'do reajuste mensal automático das tarifas com base nas planilhas de custos efetivamente incorridos e comprovados pela concessionária.',
          correct: false,
          whyWrong:
            'Reajustar tarifas pelos custos incorridos anularia o incentivo do Price-Cap e o transformaria em regulação pelo Custo do Serviço.',
          reasoning:
            'A força do Price-Cap está justamente em quebrar o vínculo imediato entre custo próprio e preço.',
        },
        {
          id: 'b',
          label: 'da desvinculação exógena entre o teto tarifário e o custo realizado da firma durante o ciclo entre revisões tarifárias, permitindo que a concessionária aproprie temporariamente ganhos de redução de custos antes de compartilhá-los com os usuários via Fator X.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Durante o hiato regulatório (ex.: 4 ou 5 anos), a empresa é detentora residual do lucro gerado pela sua eficiência; na revisão periódica, o Fator X repassa a tendência de produtividade à modicidade tarifária.',
        },
        {
          id: 'c',
          label: 'da fixação permanente de um Fator X negativo em todos os setores maduros, garantindo que as tarifas subam sempre acima da inflação oficial.',
          correct: false,
          whyWrong:
            'Em setores com ganhos positivos de produtividade e economias de escala, o Fator X é tipicamente positivo, fazendo a tarifa cair em termos reais (reajuste menor que o IPCA).',
          reasoning:
            'O objetivo do Fator X é simular em monopólios regulados a queda real de preços que o progresso técnico geraria em mercados competitivos.',
        },
        {
          id: 'd',
          label: 'da eliminação definitiva das revisões tarifárias periódicas durante todos os 30 anos do contrato de concessão.',
          correct: false,
          whyWrong:
            'O Price-Cap opera por ciclos regulatórios (tipicamente 4 a 5 anos), ao fim dos quais ocorre a Revisão Tarifária Periódica para reposicionar tarifas e recalibrar o Fator X.',
          reasoning:
            'Sem revisões periódicas, choques estruturais levariam ou a lucros abusivos perpétuos ou à insolvência da concessionária.',
        },
      ],
    },
    {
      id: 'l20-q09',
      kind: 'mcq',
      topic: 'Cálculo Comparativo TIR vs. Price-Cap',
      source: 'FGV — AGENERSA (Especialista em Regulação Econômica)',
      prompt:
        'Uma concessionária possui demanda P = 100 − Q (Q em mil ligações), custo fixo CF = R$ 700 mil e custo marginal inicial CMg = R$ 20. Sob regulação pela TIR (P = CMe), a tarifa era de R$ 30,00 (Q = 70 mil, lucro zero). Ao migrar para o Price-Cap, a agência aplica Fator X = R$ 4,00, fixando o teto em P = R$ 26,00, e o incentivo leva a firma a reduzir seu CMg para R$ 15,00. Comparando o novo equilíbrio Price-Cap com a TIR anterior, conclui-se que:',
      options: [
        {
          id: 'a',
          label: 'o consumidor paga tarifa menor (R$ 26,00 vs. R$ 30,00), a quantidade sobe para 74 mil ligações e a concessionária obtém lucro positivo de +R$ 114 mil graças à eficiência.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Em P = 26, Q = 100 − 26 = 74 mil e Receita = 26 × 74 = R$ 1.924 mil. Com CMg = 15, Custo Total = 700 + 15 × 74 = 700 + 1.110 = R$ 1.810 mil. Lucro = 1.924 − 1.810 = +R$ 114 mil: ganham usuários e concessionária!',
        },
        {
          id: 'b',
          label: 'a concessionária sofre prejuízo de −R$ 182 mil, pois qualquer redução tarifária abaixo de R$ 30,00 inviabiliza a empresa.',
          correct: false,
          whyWrong:
            'Prejuízo só ocorreria se o CMg permanecesse estático em R$ 20 (700 + 20×74 = 2.180 > 1.924); a queda endógena do CMg para R$ 15 reduziu o CMe para R$ 24,46 < R$ 26,00.',
          reasoning:
            'Esse cálculo ilustra matematicamente por que ignorar o ganho dinâmico de produtividade subestima a força do Price-Cap.',
        },
        {
          id: 'c',
          label: 'a quantidade atendida cai para 66 mil ligações e o lucro permanece exatamente zero.',
          correct: false,
          whyWrong:
            'Com tarifa menor (R$ 26 < R$ 30) ao longo de demanda negativamente inclinada, a quantidade demandada aumenta (de 70 para 74 mil), jamais diminui.',
          reasoning:
            'Q = 100 − 26 = 74 mil conexões.',
        },
        {
          id: 'd',
          label: 'o excedente do consumidor diminui, pois a empresa passou a ter lucro positivo de +R$ 114 mil.',
          correct: false,
          whyWrong:
            'O excedente do consumidor subiu de 0,5×70×70 = R$ 2.450 mil para 0,5×74×74 = R$ 2.738 mil (+R$ 288 mil), pois o preço caiu e a quantidade consumida aumentou.',
          reasoning:
            'Eficiência produtiva não é jogo de soma zero: a redução de desperdícios amplia o excedente total da economia.',
        },
      ],
    },
    {
      id: 'l20-q10',
      kind: 'mcq',
      topic: 'Qualidade do Serviço no Price-Cap',
      source: 'CEBRASPE — CNU (Regulação e Agências Federais)',
      prompt:
        'Embora a regulação por Price-Cap (IPCA − X) supere a regulação pela TIR no estímulo à redução de custos operacionais, sua implementação isolada introduz um risco regulatório clássico que exige instrumentos complementares. Trata-se do risco de:',
      options: [
        {
          id: 'a',
          label: 'sobreinvestimento supérfluo em ativos imobilizados de luxo (gold-plating) para inflar a tarifa corrente.',
          correct: false,
          whyWrong:
            'Gold-plating é o risco típico da regulação pela TIR (Efeito Averch-Johnson), e não do Price-Cap.',
          reasoning:
            'No Price-Cap, gastar demais reduz diretamente o lucro do acionista.',
        },
        {
          id: 'b',
          label: 'degradação oportunista da qualidade, segurança e manutenção da rede para cortar despesas e ampliar lucros no curto prazo, exigindo metas de qualidade, indicadores técnicos (como DEC/FEC) e incentivos/penalidades vinculados à tarifa.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Como a qualidade é custosa e o consumidor cativo de um monopólio natural não pode trocar de fornecedor, o Price-Cap precisa obrigatoriamente caminhar junto com regulação de qualidade (frequentemente incorporando um componente Q de qualidade no próprio Fator X).',
        },
        {
          id: 'c',
          label: 'eliminação total do risco financeiro da concessionária perante choques macroeconômicos imprevistos, tornando o custo de capital nulo.',
          correct: false,
          whyWrong:
            'Ao contrário da TIR, o Price-Cap transfere mais risco de custos e demanda para a concessionária, tendendo a elevar ligeiramente seu custo de capital exigido (WACC).',
          reasoning:
            'Contratos de alto poder de incentivo alocam maior risco sobre o Agente.',
        },
        {
          id: 'd',
          label: 'impossibilidade jurídica de realizar consultas públicas ou Análise de Impacto Regulatório nas revisões tarifárias.',
          correct: false,
          whyWrong:
            'No Brasil, todas as revisões tarifárias periódicas e metodologias de Fator X passam obrigatoriamente por consultas/audiências públicas e AIR.',
          reasoning:
            'A transparência processual fortalece a previsibilidade do Price-Cap.',
        },
      ],
    },
    {
      id: 'l20-q11',
      kind: 'mcq',
      topic: 'Yardstick Competition (Shleifer) e Competição pelo Mercado (Demsetz)',
      source: 'CEBRASPE — ANATEL / ANEEL (Especialista em Regulação)',
      prompt:
        'Para contornar a assimetria de informação em monopólios naturais, a literatura regulatória desenvolveu mecanismos como a Regulação por Comparação (Yardstick Competition, de Andrei Shleifer) e o leilão pela franquia monopolista (competição pelo mercado, de Harold Demsetz). Assinale a afirmativa correta acerca desses mecanismos.',
      options: [
        {
          id: 'a',
          label: 'Na Yardstick Competition, o preço permitido à concessionária i depende do desempenho médio de custos de outras concessionárias comparáveis (excluindo o próprio custo de i), criando competição virtual que reduz a renda informacional sem destruir o incentivo de corte de custos.',
          correct: true,
          whyWrong: '',
          reasoning:
            'Se a tarifa da firma A depende dos custos de B, C e D, quando A corta R$ 1 em seu próprio custo sua tarifa não cai por causa disso — mantendo 100% do incentivo marginal —, mas como todas fazem o mesmo, a média setorial cai e beneficia os consumidores!',
        },
        {
          id: 'b',
          label: 'A Yardstick Competition só funciona quando todas as empresas atuam disputando exatamente os mesmos clientes na mesma rua, sendo inaplicável a monopólios regionais.',
          correct: false,
          whyWrong:
            'O modelo de Shleifer (1985) foi desenhado especificamente para monopólios locais/regionais separados geograficamente (como distribuidoras estaduais de energia ou companhias de água), ajustando diferenças ambientais por econometria/DEA.',
          reasoning:
            'Se houvesse competição direta na mesma rua, nem seria monopólio natural.',
        },
        {
          id: 'c',
          label: 'O leilão de Demsetz pela menor tarifa elimina por completo a necessidade de agências reguladoras durante contratos de infraestrutura de 30 anos, pois contratos de longo prazo são perfeitamente completos.',
          correct: false,
          whyWrong:
            'Oliver Williamson demonstrou os limites práticos de Demsetz: em ativos específicos de longa duração, contratos são inevitavelmente incompletos, exigindo agência reguladora para gerir reequilíbrios, expansões e qualidade.',
          reasoning:
            'No Brasil, combina-se o leilão de Demsetz na licitação com regulação por incentivos ao longo de toda a concessão.',
        },
        {
          id: 'd',
          label: 'Na competição pelo mercado de Demsetz, vence o leilão a empresa que propuser cobrar a maior tarifa possível do consumidor sem pagar outorga.',
          correct: false,
          whyWrong:
            'No leilão clássico de Demsetz vence quem ofertar a menor tarifa ao usuário (aproximando o preço do custo médio mínimo CMe), extraindo a renda monopolista em favor do consumidor.',
          reasoning:
            'A disputa competitiva entre licitantes na entrada empurra a tarifa ofertada em direção a P = CMe.',
        },
      ],
    },
    {
      id: 'l20-q12',
      kind: 'open',
      topic: 'Discursiva — Comparação TIR vs. Price-Cap e Assimetria de Informação',
      prompt:
        'Questão discursiva (padrão CEBRASPE — Especialista em Regulação): Sob a ótica do problema Agente-Principal e da assimetria de informação, compare os modelos de regulação pela Taxa Interna de Retorno (Custo do Serviço) e por Preço-Teto (Price-Cap / IPCA − X), analisando: (i) poder de incentivo à eficiência produtiva e risco financeiro; (ii) Efeito Averch-Johnson vs. risco sobre a qualidade do serviço; e (iii) como a Yardstick Competition auxilia a calibração regulatória.',
      sampleAnswer:
        'Na relação Agente-Principal, a concessionária (Agente) detém informação privada superior sobre seus custos intrínsecos (seleção adversa) e seu esforço gerencial (risco moral) frente à agência reguladora (Principal). (i) A regulação pela TIR / Custo do Serviço fixa a tarifa para cobrir custos auditados mais retorno sobre o capital (P = CMe): apresenta baixo risco financeiro e menor custo de capital para a firma, mas baixíssimo poder de incentivo à eficiência produtiva, pois cortes de custos são absorvidos pela queda da tarifa. Já o Price-Cap (IPCA − X) desvincula o teto tarifário do custo próprio durante o ciclo entre revisões: aloca maior risco à firma, mas possui alto poder de incentivo, pois a empresa retém temporariamente os lucros da eficiência antes de compartilhá-los via Fator X. (ii) Enquanto a TIR induz sobrecapitalização quando a remuneração regulatória supera o custo do capital (Efeito Averch-Johnson), o Price-Cap puro cria o risco oposto de subinvestimento em manutenção e degradação da qualidade para inflar margens, exigindo indicadores técnicos (como DEC/FEC) e penalidades. (iii) A Yardstick Competition (Shleifer) mitiga a assimetria informacional ao referenciar os custos operacionais e o Fator X no benchmarking de concessionárias comparáveis (ou empresa de referência), extraindo renda informacional sem punir individualmente o esforço da firma eficiente.',
      rubric: [
        'Enquadrou o problema Agente-Principal identificando a Agência como Principal, a Concessionária como Agente, seleção adversa (custos ocultos) e risco moral (esforço oculto).',
        'Comparou poder de incentivo e alocação de risco: TIR = baixo incentivo / menor risco para a firma (P = CMe); Price-Cap = alto incentivo / maior risco operacional no ciclo com repasse posterior via Fator X.',
        'Contrastou as distorções simétricas: sobrecapitalização do Efeito Averch-Johnson na TIR versus risco de precarização da qualidade no Price-Cap (exigindo metas e multas de qualidade).',
        'Explicou o papel da Yardstick Competition (benchmarking comparativo) para quebrar a assimetria de custos sem eliminar o incentivo à produtividade.',
      ],
    },
  ],
  misconceptionIds: [
    'm-monopolio-natural-p-cmg-lucro',
    'm-price-cap-dispensa-qualidade',
    'm-captura-so-corrupcao',
  ],
  brazilCase: {
    title: 'Regulação por incentivos na prática brasileira: ANEEL, Fator X, Parcelas A/B e qualidade DEC/FEC',
    period: '1996–2025',
    paragraphs: [
      'A regulação da distribuição de energia elétrica pela ANEEL (criada pela Lei 9.427/1996) é um dos exemplos mais sofisticados de modelo híbrido por incentivos em provas de regulação no Brasil. Para equilibrar risco e eficiência, a receita da distribuidora é dividida em duas partes: a Parcela A (custos não gerenciáveis pela empresa, como compra de energia de geradoras, transmissão e encargos setoriais, que têm repasse neutro) e a Parcela B (custos gerenciáveis de operação, manutenção e remuneração de capital, submetidos à lógica de Price-Cap com Fator X!).',
      'Nos ciclos de Revisão Tarifária Periódica (a cada 4 ou 5 anos), a ANEEL aplica Yardstick Competition (benchmarking econométrico e Análise Envoltória de Dados — DEA entre dezenas de distribuidoras brasileiras) para definir o custo operacional eficiente, evitando repassar ineficiências ao consumidor. Já o Fator X da ANEEL é composto por três dimensões: Pd (ganhos de produtividade média do setor), T (trajetória para convergir custos operacionais ao benchmark eficiente) e Q (incentivo direto à qualidade técnica e comercial!).',
      'Esse componente Q responde diretamente à vulnerabilidade clássica do Price-Cap: se a concessionária piorar os indicadores DEC (Duração Equivalente de Interrupção por Unidade Consumidora) e FEC (Frequência Equivalente de Interrupção), ela perde receita tarifária automaticamente. Lógica semelhante permeia concessões rodoviárias e ferroviárias da ANTT e compromissos de cobertura e qualidade da ANATEL.',
    ],
    facts: [
      {
        metric: 'Parcela A vs. B',
        label: 'Separação tarifária da ANEEL: repasse de custos exógenos (A) e Price-Cap nos gerenciáveis (B)',
        source: 'ANEEL / PRORET',
        date: '2024',
      },
      {
        metric: 'X = Pd + T + Q',
        label: 'Estrutura do Fator X na distribuição elétrica: Produtividade + Trajetória (Yardstick) + Qualidade',
        source: 'ANEEL / PRORET',
        date: '2024',
      },
      {
        metric: '11 Agências',
        label: 'Agências reguladoras federais regidas pela Lei Geral nº 13.848/2019 (com AIR obrigatória)',
        source: 'Casa Civil / Lei 13.848',
        date: '2019–2025',
      },
    ],
    takeaway:
      'A regulação moderna combina o melhor de cada modelo: leilão competitivo na entrada (Demsetz), Price-Cap nos custos gerenciáveis (Parcela B), benchmarking comparativo (Yardstick) e tarifas atreladas a indicadores objetivos de qualidade (DEC/FEC).',
  },
  feynman: {
    prompt:
      'Explique para um colega por que não dá para ter dez redes elétricas concorrendo na mesma rua, por que mandar cobrar P = CMg quebra a concessionária, e como o Price-Cap (IPCA − X) com Yardstick vence a preguiça e o inchaço da TIR sem deixar a qualidade cair.',
    keyPoints: [
      { id: 'l20-fp-1', text: 'Expliquei o papel do Estado Regulador (Art. 174 CF/88) e por que agências precisam de autonomia e AIR.' },
      { id: 'l20-fp-2', text: 'Defini monopólio natural pela subaditividade de custos e mostrei por que P = CMg gera déficit igual ao custo fixo.' },
      { id: 'l20-fp-3', text: 'Diferenciei Teoria da Captura (Stigler) e o problema Agente-Principal (seleção adversa vs. risco moral).' },
      { id: 'l20-fp-4', text: 'Comparei TIR / Custo do Serviço (P = CMe e Efeito Averch-Johnson) com Price-Cap (IPCA − X e incentivo de corte de custos).' },
      { id: 'l20-fp-5', text: 'Expliquei por que o Price-Cap exige regulação de qualidade e como Yardstick (Shleifer) e Demsetz reduzem a assimetria.' },
    ],
    commonPitfalls: [
      { id: 'l20-pit-1', text: 'Evitei dizer que P = CMg dá lucro zero no monopólio natural (quem dá lucro zero é P = CMe).' },
      { id: 'l20-pit-2', text: 'Evitei associar o Efeito Averch-Johnson ao Price-Cap ou achar que captura só existe quando há corrupção ilegal.' },
    ],
  },
  summary: [
    'No Estado Regulador (Art. 174 CF/88; Lei 13.848/2019), agências com autonomia, mandatos não coincidentes e AIR oferecem compromisso crível e mitigam a captura regulatória (Stigler-Peltzman).',
    'Monopólios naturais exibem subaditividade de custos (CMe > CMg): o monopólio livre gera alto peso morto, o First-Best (P = CMg) gera déficit financeiro e a TIR (P = CMe) equilibra o caixa mas tem baixo incentivo e induz sobrecapitalização (Efeito Averch-Johnson).',
    'Para superar seleção adversa e risco moral (Agente-Principal), a regulação por incentivos combina Price-Cap (IPCA − X), comparação entre firmas (Yardstick de Shleifer), leilão de entrada (Demsetz) e metas rígidas de qualidade.',
  ],
};
