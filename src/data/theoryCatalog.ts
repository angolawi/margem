import type { TheoryChapterMeta, TheoryPart, TheoryPartTitle } from './theoryTypes';

export const THEORY_CHAPTERS: TheoryChapterMeta[] = [
  // PARTE I — INTRODUÇÃO À ECONOMIA (Cap. 1)
  {
    slug: 'introducao-a-economia',
    chapterNumber: 1,
    part: 'I',
    partTitle: 'Introdução à Economia',
    domain: 'micro',
    title: 'Introdução à Economia: Escassez, Sistemas e Fronteira Produtiva',
    subtitle:
      'O problema econômico fundamental, as cinco funções do sistema de preços, o fluxo circular da renda e a lei dos custos crescentes na CPP.',
    readingMin: 22,
    status: 'ready',
    relatedLessonSlugs: ['escassez-custo-oportunidade'],
    syllabusTopics: [
      'Escassez, bens econômicos vs. bens livres e remuneração dos fatores',
      'O quê/quanto, como e para quem produzir: mercado vs. planejamento central',
      'As 5 funções principais do mercado e ajuste por excesso de oferta/demanda',
      'Fluxo Circular da Renda: fluxo real vs. fluxo monetário nos dois mercados',
      'Curva de Possibilidades de Produção (CPP), custo de oportunidade e lei dos custos crescentes',
    ],
  },

  // PARTE II — MICROECONOMIA (Caps. 2–7)
  {
    slug: 'demanda-oferta-equilibrio',
    chapterNumber: 2,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Demanda, Oferta e Equilíbrio de Mercado',
    subtitle:
      'Hipótese coeteris paribus, efeito substituição e renda, classificação formal dos bens, deslocamentos vs. movimentos na curva e equilíbrio algébrico.',
    readingMin: 25,
    status: 'ready',
    relatedLessonSlugs: ['oferta-e-demanda', 'excedente-e-eficiencia'],
    syllabusTopics: [
      'Micro vs. Macroeconomia e o papel metodológico da hipótese coeteris paribus',
      'Procura como escala de intenções e decomposição do efeito preço (substituição + renda)',
      'Bens normais, inferiores, de consumo saciado, substitutos, complementares e de Giffen',
      'Oferta vs. quantidade ofertada, bens substitutos na produção e custos de fatores',
      'Equilíbrio competitivo, pressões de preços e resolução algébrica multivariada',
    ],
  },
  {
    slug: 'elasticidades-teoria',
    chapterNumber: 3,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Elasticidades: Preço, Receita Total, Renda, Cruzada e Oferta',
    subtitle:
      'Cálculo pontual e no arco, razão de segmentos na reta vs. funções potência isoelásticas, relação analítica com o dispêndio total e Lei de Engel.',
    readingMin: 26,
    status: 'ready',
    relatedLessonSlugs: ['elasticidades'],
    syllabusTopics: [
      'Elasticidade-preço pontual e no ponto médio (arco) e casos extremos (0 e ∞)',
      'Demonstração geométrica na reta (AC/BA) vs. funções potência isoelásticas (Q = a·P⁻ᵇ)',
      'Relação analítica e gráfica entre |Epp|, Receita Total (RT = p·q) e dispêndio',
      'Elasticidade-renda (Lei de Engel: alimentos vs. manufaturados) e elasticidade cruzada',
      'Elasticidade-preço da oferta, reta pela origem (Eps = 1) e ponte com incidência fiscal',
    ],
  },
  {
    slug: 'incidencia-tributaria-precos-minimos',
    chapterNumber: 4,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Aplicações: Incidência de Imposto sobre Vendas e Preços Mínimos',
    subtitle:
      'Imposto específico vs. ad valorem, repartição do ônus fiscal conforme elasticidades, política agrícola (compra de excedente vs. subsídio) e racionamento.',
    readingMin: 20,
    status: 'coming-soon',
    relatedLessonSlugs: ['controles-preco-impostos', 'excedente-e-eficiencia'],
    syllabusTopics: [
      'Incidência econômica vs. incidência legal e tributos diretos vs. indiretos',
      'Deslocamento da oferta por imposto específico e ad valorem e cálculo da arrecadação',
      'Política de preços mínimos: custo fiscal da compra do excedente vs. subsídio ao preço',
      'Tabelamento, tetos de preços e controle via racionamento',
    ],
  },
  {
    slug: 'teoria-da-producao',
    chapterNumber: 5,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Produção: Curto Prazo, Rendimentos Decrescentes e Escala',
    subtitle:
      'Função técnica de produção, produto total, produtividade média e marginal, os três estágios da produção e economias de escala no longo prazo.',
    readingMin: 19,
    status: 'coming-soon',
    relatedLessonSlugs: ['custos-maximizacao-lucro', 'mercado-de-trabalho'],
    syllabusTopics: [
      'Conceito tecnológico da função de produção (insumos físicos → produto físico)',
      'Produto Total (PT), Produtividade Média (PMe) e Produtividade Marginal (PMg)',
      'Lei dos Rendimentos Decrescentes no curto prazo (pelo menos um fator fixo)',
      'Rendimentos crescentes, constantes e decrescentes de escala no longo prazo',
    ],
  },
  {
    slug: 'custos-de-producao',
    chapterNumber: 6,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Custos de Produção, Isoquantas e Externalidades',
    subtitle:
      'Custos explícitos e implícitos, lucro normal, geometria das curvas CT/CMe/CVMe/CFMe/CMg, isoquantas/isocustos e custos privados vs. sociais.',
    readingMin: 22,
    status: 'coming-soon',
    relatedLessonSlugs: ['custos-maximizacao-lucro', 'externalidades-bens-publicos'],
    syllabusTopics: [
      'Custos contábeis (explícitos) vs. custos econômicos (implícitos e lucro normal)',
      'Lei dos custos crescentes, formato em U e cruzamento do CMg nos mínimos de CVMe e CMe',
      'Planejamento de longo prazo: envoltória CMeLP, isoquantas e retas de isocusto',
      'Economias e deseconomias externas: divergência entre custos privados e custos sociais',
    ],
  },
  {
    slug: 'estruturas-de-mercado-teoria',
    chapterNumber: 7,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Estruturas de Mercado: Concorrência, Monopólio e Oligopólio',
    subtitle:
      'Regra RMg = CMg, concorrência perfeita, monopólio puro e natural (subaditividade), índice de Lerner, Cournot, Bertrand, Stackelberg e concentração (HHI).',
    readingMin: 26,
    status: 'ready',
    relatedLessonSlugs: ['estruturas-de-mercado', 'teoria-dos-jogos'],
    syllabusTopics: [
      'Custos econômicos, economias de escala, subaditividade estrita e regra geral RMg = CMg',
      'Concorrência perfeita: P = RMg = CMg, fechamento no mínimo do CVMe e eficiência no longo prazo',
      'Monopólio puro e natural, Índice de Lerner, discriminação de preços (1º, 2º e 3º graus) e peso morto',
      'Oligopólio (Cournot, Bertrand, Stackelberg e colusão/cartel) e índices de concentração CR4 e HHI',
    ],
  },
  {
    slug: 'falhas-de-mercado-bem-estar',
    chapterNumber: 8,
    part: 'II',
    partTitle: 'Microeconomia',
    domain: 'micro',
    title: 'Bem-Estar e Falhas de Mercado: Bens Públicos, Externalidades e Assimetria',
    subtitle:
      'Eficiência produtiva e alocativa (Pareto), matriz rivalidade × excludibilidade (bens públicos e semipúblicos), Pigou, Coase, seleção adversa e risco moral.',
    readingMin: 27,
    status: 'ready',
    relatedLessonSlugs: ['externalidades-bens-publicos', 'excedente-e-eficiencia'],
    syllabusTopics: [
      'Eficiência produtiva vs. alocativa, Ótimo de Pareto, Teoremas do Bem-Estar e poder de mercado',
      'Bens privados, públicos puros (carona e regra de Samuelson), semipúblicos/meritórios, comuns e de clube',
      'Externalidades positivas e negativas: imposto/subsídio de Pigou e Teorema de Coase',
      'Informação assimétrica: seleção adversa (Akerlof), risco moral, sinalização (Spence) e screening',
    ],
  },

  // PARTE III — MACROECONOMIA (Caps. 9–17)
  {
    slug: 'fundamentos-politica-macroeconomica',
    chapterNumber: 9,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Fundamentos de Teoria e Política Macroeconômica',
    subtitle:
      'Metas macroeconômicas, instrumentos fiscais, monetários, cambiais e de rendas, defasagens institucionais e estrutura dos mercados agregados.',
    readingMin: 18,
    status: 'coming-soon',
    relatedLessonSlugs: ['pib-inflacao-desemprego'],
    syllabusTopics: [
      'Objetivos de política macroeconômica: pleno emprego, estabilidade, crescimento e distribuição',
      'Política fiscal vs. monetária (velocidade de aplicação e princípio da anterioridade)',
      'Política cambial, política de rendas e coordenação via orçamento monetário',
      'Os quatro mercados macroeconômicos e determinação do salário nominal no mercado de trabalho',
    ],
  },
  {
    slug: 'contabilidade-social',
    chapterNumber: 10,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Contabilidade Social e Agregados Macroeconômicos',
    subtitle:
      'Identidades das Contas Nacionais, PIB vs. PNB, preços de mercado vs. custo de fatores, carga tributária, razonete do governo e deflacionamento.',
    readingMin: 25,
    status: 'coming-soon',
    relatedLessonSlugs: ['pib-inflacao-desemprego'],
    syllabusTopics: [
      'Valor adicionado, dupla contagem e Matriz Insumo-Produto vs. Contas Nacionais',
      'PIB e PNB (RLFE), Bruto e Líquido (depreciação), preços de mercado e custo de fatores (Ti − Sub)',
      'Conta corrente das administrações públicas, transferências e carga tributária bruta e líquida',
      'Produto nominal vs. real, índices de preços e economia informal vs. subterrânea',
    ],
  },
  {
    slug: 'determinacao-renda-keynesiano',
    chapterNumber: 11,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Determinação da Renda e Produto: O Mercado de Bens e Serviços',
    subtitle:
      'Princípio da demanda efetiva, consumo e poupança, paradoxo da parcimônia, multiplicadores keynesianos, teorema de Haavelmo e acelerador.',
    readingMin: 26,
    status: 'coming-soon',
    relatedLessonSlugs: ['multiplicador-politica-fiscal', 'demanda-oferta-agregadas'],
    syllabusTopics: [
      'Equilíbrio com desemprego, igualdade ex-ante entre vazamentos e injeções e PMeC > PMgC',
      'Paradoxo da parcimônia, hiatos inflacionário/deflacionário e estabilizadores automáticos',
      'Multiplicador simples, supermultiplicador em economia aberta com governo e Teorema de Haavelmo',
      'Eficiência Marginal do Capital (EMgK) de Keynes e princípio do acelerador do investimento',
    ],
  },
  {
    slug: 'lado-monetario-moeda-bacen',
    chapterNumber: 12,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'O Lado Monetário da Economia: Moeda, Bancos e TQM',
    subtitle:
      'Funções da moeda, criação e destruição de meios de pagamento, multiplicador da base monetária, instrumentos do Bacen e Teoria Quantitativa.',
    readingMin: 23,
    status: 'coming-soon',
    relatedLessonSlugs: ['moeda-bancos-selic'],
    syllabusTopics: [
      'Liquidez, funções da moeda e agregados monetários (M1 a M4)',
      'Criação e destruição de moeda escritural e multiplicador da base monetária m = (1+c)/(c+r)',
      'Funções do Bacen, CMN e CVM, fim da Conta Movimento e compulsório/redesconto/open market',
      'Teoria Quantitativa da Moeda (MV = Py) vs. demanda por moeda e velocidade keynesiana',
    ],
  },
  {
    slug: 'analise-is-lm',
    chapterNumber: 13,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Interligação entre o Lado Real e o Monetário: Análise IS-LM',
    subtitle:
      'Equilíbrio simultâneo de produto e juros, inclinações e deslocamentos das curvas IS e LM, efeito crowding-out, armadilha da liquidez e caso clássico.',
    readingMin: 24,
    status: 'coming-soon',
    relatedLessonSlugs: ['demanda-oferta-agregadas', 'moeda-bancos-selic'],
    syllabusTopics: [
      'Derivação, inclinação e deslocamentos da curva IS (multiplicador e sensibilidade do investimento)',
      'Derivação, inclinação e deslocamentos da curva LM (demanda especulativa e oferta real de moeda)',
      'Eficácia relativa das políticas fiscal e monetária, efeito Keynes e efeito crowding-out',
      'Casos extremos: armadilha da liquidez (LM horizontal) e caso clássico (LM vertical)',
    ],
  },
  {
    slug: 'teoria-da-inflacao',
    chapterNumber: 14,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Inflação: Demanda, Custos, Inércia e Curva de Phillips',
    subtitle:
      'Causas e distorções distributivas, choques em OA-DA, estagflação, indexação e inflação inercial brasileira, ilusão monetária e escola estruturalista.',
    readingMin: 21,
    status: 'coming-soon',
    relatedLessonSlugs: ['curva-de-phillips-expectativas', 'ciclos-crises-desigualdade'],
    syllabusTopics: [
      'Conceito de alta generalizada e contínua e perda aquisitiva das rendas fixas',
      'Inflação de demanda vs. inflação de custos (choques de oferta) e estagflação',
      'Curva de Phillips, ilusão monetária e financiamento inflacionário do déficit',
      'Inflação inercial (indexação e memória inflacionária) e debate monetarista vs. estruturalista',
    ],
  },
  {
    slug: 'setor-externo-balanco-pagamentos',
    chapterNumber: 15,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'O Setor Externo: Taxa de Câmbio e Balanço de Pagamentos',
    subtitle:
      'Regimes cambiais, FOB vs. CIF, Transações Correntes, poupança externa, movimento de capitais, passivo externo líquido e organismos multilaterais.',
    readingMin: 23,
    status: 'coming-soon',
    relatedLessonSlugs: ['economia-aberta-cambio'],
    syllabusTopics: [
      'Valorização e desvalorização cambial vs. tarifas e subsídios comerciais',
      'Balança Comercial (FOB vs. CIF), Balanço de Serviços (fatores/RLFE e não-fatores) e Donativos',
      'Déficit em Transações Correntes como absorção real de poupança externa e passivo externo líquido',
      'Capitais autônomos e compensatórios e papel institucional do FMI, BIRD (Banco Mundial) e OMC',
    ],
  },
  {
    slug: 'politica-fiscal-deficit-publico',
    chapterNumber: 16,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Política Fiscal, Estrutura Tributária e Déficit Público',
    subtitle:
      'Princípios do benefício e da capacidade de pagamento, impostos progressivos vs. regressivos (ICMS/IPI) e conceitos de déficit primário, operacional e nominal.',
    readingMin: 18,
    status: 'coming-soon',
    relatedLessonSlugs: ['multiplicador-politica-fiscal'],
    syllabusTopics: [
      'Princípio do benefício vs. princípio da capacidade contributiva',
      'Tributação progressiva, proporcional e regressiva — por que ICMS e IPI são regressivos',
      'Resultado nominal, operacional (juros reais) e primário: coexistência de superávit primário e déficit operacional',
      'Déficit público (variável-fluxo) vs. dívida pública (variável-estoque)',
    ],
  },
  {
    slug: 'crescimento-desenvolvimento-harrod-domar',
    chapterNumber: 17,
    part: 'III',
    partTitle: 'Macroeconomia',
    domain: 'macro',
    title: 'Noções de Crescimento e Desenvolvimento Econômico',
    subtitle:
      'Crescimento vs. desenvolvimento humano, modelo Harrod-Domar ampliado com depreciação, população e poupança externa e equilíbrio em fio de navalha.',
    readingMin: 19,
    status: 'coming-soon',
    relatedLessonSlugs: ['crescimento-produtividade', 'ciclos-crises-desigualdade'],
    syllabusTopics: [
      'Crescimento quantitativo do produto vs. desenvolvimento econômico e IDH',
      'Modelo Harrod-Domar (g = s·v): relação produto-capital, coeficientes fixos e fio de navalha',
      'Modelo ampliado com poupança externa, depreciação e crescimento demográfico per capita',
      'Taxa efetiva, taxa garantida e taxa natural de crescimento',
    ],
  },

  // PARTE IV — SETOR PÚBLICO E REGULAÇÃO (Caps. 18–20)
  {
    slug: 'economia-setor-publico',
    chapterNumber: 18,
    part: 'IV',
    partTitle: 'Setor Público e Regulação',
    domain: 'regulacao',
    title: 'Economia do Setor Público: Funções do Governo, Estabilização e Desenvolvimento',
    subtitle:
      'Evolução histórica do papel do Estado, funções alocativa, distributiva e estabilizadora de Musgrave, política anticíclica e promoção do desenvolvimento.',
    readingMin: 25,
    status: 'ready',
    relatedLessonSlugs: ['governo-estabilizacao-desenvolvimento'],
    syllabusTopics: [
      'Evolução das funções do Estado: Liberal clássico, Welfare State/Desenvolvimentista e Estado Regulador',
      'Lei de Wagner, efeito translação e as três funções clássicas de Richard Musgrave',
      'Papel na estabilização econômica: política fiscal anticíclica, estabilizadores automáticos e metas de inflação',
      'Promoção do desenvolvimento: infraestrutura, capital humano, inovação e falhas de coordenação',
    ],
  },
  {
    slug: 'estado-regulador-teorias-regulacao',
    chapterNumber: 19,
    part: 'IV',
    partTitle: 'Setor Público e Regulação',
    domain: 'regulacao',
    title: 'O Estado Regulador, Agências Reguladoras, Captura e Agente-Principal',
    subtitle:
      'Art. 174/175 da CF/88, criação e governança das agências (Lei 13.848/2019), Teoria Econômica da Regulação (Stigler/Peltzman), Captura e Agente-Principal.',
    readingMin: 28,
    status: 'ready',
    relatedLessonSlugs: ['regulacao-monopolio-price-cap'],
    syllabusTopics: [
      'Estado empresário vs. Estado regulador (CF/88, PND, concessões e PPPs)',
      'Criação das Agências Reguladoras no Brasil, autarquias especiais, autonomia, quarentena e AIR (Lei 13.848/2019)',
      'Teoria do Interesse Público (Pigou) vs. Teoria Econômica da Regulação (Stigler, Peltzman, Becker) e Teoria da Captura',
      'Teoria do Agente-Principal na regulação e condicionamentos políticos (inconsistência temporal e hold-up)',
    ],
  },
  {
    slug: 'modelos-regulatorios',
    chapterNumber: 20,
    part: 'IV',
    partTitle: 'Setor Público e Regulação',
    domain: 'regulacao',
    title: 'Modelos Regulatórios: Custo do Serviço, Price-Cap, Yardstick e Demsetz',
    subtitle:
      'Tarifação de monopólio natural (first-best, second-best e Ramsey), TIR e efeito Averch-Johnson, Price-Cap (RPI − X), competição por comparação e acesso a redes.',
    readingMin: 28,
    status: 'ready',
    relatedLessonSlugs: ['regulacao-monopolio-price-cap'],
    syllabusTopics: [
      'Dilema do monopólio natural: P = CMg com subsídio vs. P = CMe, tarifas em duas partes e preços de Ramsey-Boiteux',
      'Regulação pelo Custo do Serviço / Taxa Interna de Retorno (TIR) e o viés de sobrecapitalização (Averch-Johnson)',
      'Regulação por incentivos: Preço-Teto (Price-Cap / RPI − X), Receita-Teto, Fator X e regulação de qualidade',
      'Yardstick Competition (Shleifer), Franchise Bidding (Demsetz), Essential Facilities (ECPR) e Regulação Responsiva',
    ],
  },
];

export const EDITAL_REGULACAO_THEORY_SLUGS = new Set<string>([
  'introducao-a-economia',
  'demanda-oferta-equilibrio',
  'elasticidades-teoria',
  'estruturas-de-mercado-teoria',
  'falhas-de-mercado-bem-estar',
  'economia-setor-publico',
  'estado-regulador-teorias-regulacao',
  'modelos-regulatorios',
]);

export const THEORY_PARTS: Array<{
  part: TheoryPart;
  title: TheoryPartTitle;
  description: string;
  chapters: TheoryChapterMeta[];
}> = [
  {
    part: 'I',
    title: 'Introdução à Economia',
    description: 'Conceitos matriciais da ciência econômica, sistemas de coordenação, fluxo circular e fronteira produtiva.',
    chapters: THEORY_CHAPTERS.filter((c) => c.part === 'I'),
  },
  {
    part: 'II',
    title: 'Microeconomia',
    description: 'Formação de preços em mercados específicos, elasticidades, incidência fiscal, produção, custos e estruturas de mercado.',
    chapters: THEORY_CHAPTERS.filter((c) => c.part === 'II'),
  },
  {
    part: 'III',
    title: 'Macroeconomia',
    description: 'Contabilidade social, determinação keynesiana da renda, moeda, modelo IS-LM, inflação, setor externo, finanças públicas e crescimento.',
    chapters: THEORY_CHAPTERS.filter((c) => c.part === 'III'),
  },
  {
    part: 'IV',
    title: 'Setor Público e Regulação',
    description: 'Evolução e funções econômicas do governo (Musgrave), estabilização, desenvolvimento, agências reguladoras, captura, agente-principal e modelos tarifários.',
    chapters: THEORY_CHAPTERS.filter((c) => c.part === 'IV'),
  },
];

export function getTheoryChapterMeta(slug: string): TheoryChapterMeta | undefined {
  return THEORY_CHAPTERS.find((c) => c.slug === slug);
}

export function getReadyTheoryForLesson(lessonSlug: string): TheoryChapterMeta | undefined {
  return THEORY_CHAPTERS.find(
    (c) => c.status === 'ready' && c.relatedLessonSlugs.includes(lessonSlug),
  );
}
