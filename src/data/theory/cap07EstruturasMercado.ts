import type { TheoryChapterData } from '../theoryTypes';

export const CAP07_ESTRUTURAS_MERCADO: TheoryChapterData = {
  slug: 'estruturas-de-mercado-teoria',
  epigraph:
    '“Entre os polos ideais da atomicidade competitiva e do poder absoluto do monopolista, a organização industrial investiga como a escala tecnológica, as barreiras à entrada e a interdependência estratégica moldam preços, eficiência e a necessidade de regulação pública.” — Síntese baseada em Vasconcellos, Pindyck & Tirole',
  keyTakeaways: [
    'O lucro econômico difere do lucro contábil por deduzir os custos implícitos (custo de oportunidade do capital e do trabalho próprios); qualquer firma que opere maximiza lucro onde a Receita Marginal iguala o Custo Marginal (RMg = CMg), com o CMg cruzando a RMg por baixo.',
    'A base formal rigorosa do monopólio natural é a subaditividade estrita da função custo — C(∑qᵢ) < ∑C(qᵢ) —, pela qual uma única firma atende toda a demanda relevante a custo total menor que duas ou mais firmas; economias de escala são condição suficiente (no caso uniproduto), mas não necessária, para a subaditividade.',
    'Em concorrência perfeita, a firma é tomadora de preços (P = RMg = CMg), encerra atividades no curto prazo se P < CVMe_min e, no longo prazo, a livre entrada e saída conduz a P = CMe_min com lucro econômico zero (apenas lucro normal) e máxima eficiência produtiva e alocativa.',
    'O monopolista enfrenta a demanda de mercado, não possui curva de oferta, opera sempre no trecho elástico (quando CMg > 0) e exerce poder de mercado medido pelo Índice de Lerner L = (P − CMg)/P = 1/|ε_d|, restringindo a quantidade e gerando peso morto.',
    'Na taxonomia de Pigou, a discriminação de preços de 1º grau captura todo o excedente do consumidor mas elimina o peso morto; a de 2º grau opera por autosseleção via menus não lineares; e a de 3º grau cobra preço superior do segmento cuja demanda é menos elástica.',
    'Nos oligopólios, Cournot (quantidades simultâneas) gera produto intermediário entre monopólio e concorrência, Stackelberg confere vantagem ao líder sequencial e Bertrand (preços com bens homogêneos) replica P = CMg com apenas duas firmas; na defesa da concorrência, o CADE avalia a concentração pelo CR4 e pelo HHI = ∑sᵢ² (com ΔHHI = 2·s₁·s₂ em fusões horizontais).',
  ],
  sections: [
    {
      id: 'custos-escala-subaditividade-lucro',
      code: '7.1',
      title: 'Custos Econômicos, Economias de Escala, Subaditividade Estrita e Maximização de Lucro',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'A morfologia de qualquer mercado decorre da interação entre o tamanho da demanda relevante, a tecnologia de custos disponível às firmas e as condições institucionais ou estratégicas de entrada. Antes de contrastar as estruturas de mercado, é indispensável precisar o conceito econômico de custo: diferentemente da contabilidade societária — que registra apenas desembolsos explícitos com salários, matérias-primas, aluguéis contratados e juros bancários —, a teoria microeconômica trabalha com o Custo Econômico Total, que soma aos custos explícitos todos os custos implícitos (custos de oportunidade dos fatores pertencentes aos próprios sócios, em especial a remuneração alternativa que o capital próprio obteria na melhor aplicação de risco equivalente).',
            'Essa distinção redefine a leitura do resultado empresarial. Quando a Receita Total iguala exatamente o Custo Econômico Total (Π = RT − CT = 0), o lucro econômico (ou extraordinário) é nulo, mas a firma está auferindo o chamado lucro normal — a remuneração justa que mantém o empresário e o capital alocados naquela atividade. Um lucro econômico estritamente positivo (Π > 0) significa rentabilidade superior ao custo de oportunidade de mercado e funciona, na ausência de barreiras, como ímã para a entrada de novos concorrentes.',
            'No longo prazo, todos os insumos são variáveis e a envoltória das curvas de custo médio de curto prazo define o Custo Médio de Longo Prazo (CMeLP). Diz-se que a tecnologia exibe economias de escala (ou rendimentos crescentes de escala quando os preços dos insumos são constantes) no intervalo em que o CMeLP é decrescente com o produto (CMgLP < CMeLP), fruto de indivisibilidades técnicas, especialização da planta e regras geométricas de capacidade (como em dutos, redes elétricas e telecomunicações). Inversamente, há deseconomias de escala quando o CMeLP torna-se ascendente (CMgLP > CMeLP), tipicamente por gargalos gerenciais e custos de coordenação burocrática. O menor nível de produto que atinge o mínimo do CMeLP denomina-se Escala Mínima Eficiente (EME): quando a EME é diminuta frente à demanda do mercado, cabem inúmeras firmas eficientes; quando a EME aproxima-se ou supera toda a demanda de mercado, a concorrência atomizada torna-se tecnologicamente inviável.',
          ],
        },
        {
          kind: 'formula',
          label: 'Subaditividade Estrita da Função Custo e Regra Geral de Maximização de Lucro',
          expression:
            'C(∑ qᵢ) < ∑ C(qᵢ)   [Subaditividade]     e     dΠ/dq = 0  ⇒  RMg(q*) = CMg(q*)',
          legend: [
            {
              symbol: 'C(Q)',
              meaning:
                'Custo econômico total de uma única firma produzir toda a demanda de mercado Q = q₁ + q₂ + … + qₖ (com k ≥ 2 e qᵢ > 0)',
            },
            {
              symbol: '∑ C(qᵢ)',
              meaning:
                'Soma dos custos totais caso o mesmo volume Q seja fragmentado entre k firmas distintas operando com a mesma tecnologia',
            },
            {
              symbol: 'RMg(q)',
              meaning: 'Receita Marginal (dRT/dq): acréscimo de receita gerado pela última unidade vendida',
            },
            {
              symbol: 'CMg(q)',
              meaning: 'Custo Marginal (dCT/dq): acréscimo de custo total para produzir a última unidade',
            },
          ],
          derivationSteps: [
            '1. Condição de Primeira Ordem (CPO) do lucro Π(q) = RT(q) − CT(q): dΠ/dq = dRT/dq − dCT/dq = 0 ⇔ RMg(q*) = CMg(q*), válida para qualquer estrutura de mercado (concorrência, monopólio ou oligopólio) caso a firma decida produzir q* > 0.',
            '2. Condição de Segunda Ordem (CSO): d²Π/dq² = dRMg/dq − dCMg/dq < 0 ⇔ dCMg/dq > dRMg/dq. Geometricamente, a curva de CMg deve interceptar a curva de RMg por baixo (se cortar por cima, trata-se de ponto de mínimo lucro / máximo prejuízo).',
            '3. No monopólio natural multiproduto, a subaditividade estrita combina economias de escala específicas a cada linha com economias de escopo: C(q_A, q_B) < C(q_A, 0) + C(0, q_B).',
          ],
        },
        {
          kind: 'callout',
          tone: 'exam-trap',
          title: 'Armadilha Clássica (CEBRASPE / FGV): Subaditividade Estrita vs. Economias de Escala',
          body: [
            'Na moderna teoria da regulação (Baumol, Panzar & Willig, 1982), a definição exata — condição necessária e suficiente — de monopólio natural é a subaditividade estrita da função custo para o nível relevante de demanda Q, e NÃO simplesmente a presença de economias de escala.',
            'Para uma firma uniproduto, economias de escala (CMe decrescente até Q) são condição SUFICIENTE para a subaditividade, mas NÃO NECESSÁRIA: mesmo que a demanda cruze a curva de CMe já em um pequeno trecho ascendente logo após a Escala Mínima Eficiente (deseconomias locais de escala), ainda pode ser muito mais barato manter uma única planta ligeiramente acima do ponto mínimo do que duplicar toda a infraestrutura fixa em duas plantas subutilizadas.',
          ],
        },
      ],
    },
    {
      id: 'concorrencia-perfeita',
      code: '7.2',
      title: 'Concorrência Perfeita: Curto Prazo, Ponto de Fechamento e Equilíbrio de Longo Prazo',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'O modelo de concorrência perfeita constitui o referencial normativo (*benchmark*) da microeconomia para avaliar eficiência e bem-estar social. Embora poucos mercados reais satisfaçam integralmente suas premissas (commodities agrícolas padronizadas e certos ativos financeiros em bolsa aproximam-se bastante), o modelo revela sob quais condições a busca descentralizada pelo lucro privado conduz ao menor custo unitário possível e à igualdade entre preço e custo marginal.',
          ],
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'As Quatro Hipóteses Estruturais da Concorrência Perfeita',
          body: [
            '1. Atomicidade: existem inúmeros compradores e vendedores, cada qual representando fração infinitesimal do volume total transacionado; nenhum agente individual consegue alterar o preço de equilíbrio, atuando como tomador de preço (price taker).',
            '2. Homogeneidade do produto: as mercadorias ofertadas por todas as firmas são substitutas perfeitas entre si, inexistindo fidelidade de marca ou diferenciação qualitativa.',
            '3. Livre entrada e saída (ausência de barreiras): fatores de produção gozam de perfeita mobilidade no longo prazo, permitindo que novas empresas ingressem ou firmas deficitárias abandonem a indústria sem custos irrecuperáveis impeditivos (sunk costs).',
            '4. Transparência perfeita de mercado: consumidores e produtores detêm informação completa e simétrica sobre preços, qualidade e tecnologia.',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Como a firma individual é tomadora do preço de mercado P*, ela defronta-se com uma curva de demanda perfeitamente elástica (horizontal) à altura P*, embora a demanda agregada da indústria continue sendo negativamente inclinada. Disso resulta que cada unidade adicional vendida acrescenta exatamente P* ao faturamento: P* = RMe = RMg. Ao aplicar a regra universal RMg = CMg, obtém-se a condição de ótimo da firma perfeitamente competitiva: P* = CMg(q*) no ramo ascendente do custo marginal.',
            'No curto prazo — horizonte em que o tamanho da planta é fixo e existem custos fixos inevitáveis (CF > 0) —, encontrar q* tal que P* = CMg não basta: a firma precisa decidir se vale a pena operar ou suspender temporariamente a produção. Se fechar as portas (q = 0), sua receita é zero e seu prejuízo iguala o custo fixo (−CF). Se produzir q* > 0, seu resultado é Π = RT − CF − CV = (RT − CV) − CF. Portanto, operar reduz o prejuízo (ou gera lucro) sempre que a receita cobrir ao menos os custos variáveis totais (RT ≥ CV), o que equivale a P* ≥ CVMe(q*). Caso o preço de mercado caia abaixo do ponto mínimo do Custo Variável Médio (P* < CVMe_min), cada unidade fabricada sequer paga sua própria folha operacional e insumos diretos, agravando as perdas além do custo fixo: a firma atinge o ponto de fechamento (shutdown point) e oferta q = 0. Consequentemente, a curva de oferta individual de curto prazo coincide com o segmento crescente da curva de CMg situado acima do mínimo do CVMe.',
            'No longo prazo, não há custos fixos (se P < CMeLP, a firma simplesmente sai do mercado) e opera o mecanismo de livre entrada e saída. Se no curto prazo houver lucro econômico positivo (P > CMe), novas empresas entram na indústria, deslocando a curva de oferta de mercado para a direita e derrubando o preço; se houver prejuízo econômico (P < CMe), empresas saem, contraindo a oferta agregada e elevando o preço. Esse processo cessa unicamente quando o lucro econômico anula-se para as firmas marginais:',
          ],
        },
        {
          kind: 'formula',
          label: 'Condição de Fechamento (Curto Prazo) e Equilíbrio de Longo Prazo Competitivo',
          expression:
            'Curto Prazo: oferta q* > 0  ⇔  P ≥ CVMe_min     |     Longo Prazo: P* = CMgLP = CMeLP_min  (Π = 0)',
          legend: [
            {
              symbol: 'CVMe_min',
              meaning: 'Valor mínimo do Custo Variável Médio (onde CMg cruza o CVMe): piso de operação no curto prazo',
            },
            {
              symbol: 'CMeLP_min',
              meaning: 'Mínimo do Custo Médio de Longo Prazo (Escala Mínima Eficiente): piso de permanência no longo prazo',
            },
            {
              symbol: 'Π = 0',
              meaning: 'Lucro econômico nulo: a receita remunera exatamente todos os fatores ao seu custo de oportunidade (lucro normal)',
            },
          ],
          derivationSteps: [
            '1. Se CVMe_min ≤ P < CMe no curto prazo, a firma tem prejuízo econômico, MAS continua operando porque P − CVMe > 0 gera margem de contribuição positiva para amortizar parte do custo fixo.',
            '2. No equilíbrio competitivo de longo prazo verificam-se simultaneamente Eficiência Produtiva (P = CMeLP_min, produção ao menor custo unitário factível) e Eficiência Alocativa (P = CMgLP, maximização da soma dos excedentes do consumidor e do produtor, sem peso morto).',
          ],
        },
      ],
    },
    {
      id: 'monopolio-lerner-discriminacao',
      code: '7.3',
      title: 'Monopólio Puro e Natural, Índice de Lerner, Peso Morto e Discriminação de Preços',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'No extremo oposto à concorrência perfeita encontra-se o monopólio, estrutura na qual um único ofertante responde pela totalidade de um bem ou serviço sem substitutos próximos e protegido por barreiras à entrada. Essas barreiras podem ser: (i) tecnológicas ou estruturais, como no monopólio natural derivado da subaditividade estrita de custos em indústrias de rede (transmissão e distribuição de energia elétrica, saneamento básico, ferrovias); (ii) legais ou institucionais (patentes, direitos autorais, concessões públicas exclusivas); (iii) controle exclusivo de insumos essenciais (essential facilities); ou (iv) barreiras estratégicas erguidas pela incumbente (investimento em capacidade ociosa dissuasória, custos de troca e efeitos de rede).',
            'Diferentemente da firma competitiva, o monopolista defronta-se com a própria curva de demanda de mercado, negativamente inclinada: P = P(Q), com dP/dQ < 0. Para vender uma unidade extra (sem discriminar preços), ele precisa reduzir o preço não apenas sobre a unidade marginal, mas também sobre todas as unidades inframarginais anteriores. Por isso, para qualquer Q > 0, a Receita Marginal situa-se estritamente abaixo do preço (RMg < P = RMe). Na demanda linear inversa P = a − bQ, a receita total é RT = aQ − bQ² e a receita marginal possui exatamente o dobro da inclinação da demanda: RMg = a − 2bQ.',
            'Duas propriedades fundamentais do monopólio são cobradas sistematicamente por CEBRASPE e FGV. A primeira é a inexistência de curva de oferta no monopólio: uma curva de oferta pressupõe uma relação funcional unívoca que associe a cada preço uma única quantidade ofertada, independentemente da demanda; no monopólio, rotações da curva de demanda que alteram sua elasticidade podem levar o monopolista a cobrar o mesmo preço para quantidades diferentes, ou preços diferentes para a mesma quantidade. A segunda propriedade decorre da expressão algébrica da receita marginal e do Índice de Lerner:',
          ],
        },
        {
          kind: 'formula',
          label: 'Receita Marginal, Índice de Lerner e Regra do Markup Monopolista',
          expression:
            'RMg = P · (1 − 1/|ε_d|) = CMg   ⇒   L = (P − CMg) / P = 1 / |ε_d|   ⇔   P = CMg / (1 − 1/|ε_d|)',
          legend: [
            {
              symbol: '|ε_d|',
              meaning: 'Módulo da elasticidade-preço da demanda no ponto escolhido pelo monopolista (|dQ/dP · P/Q|)',
            },
            {
              symbol: 'L',
              meaning: 'Índice de Lerner de poder de mercado (0 ≤ L < 1): nulo em concorrência perfeita (P = CMg) e crescente à medida que a demanda se torna menos elástica',
            },
            {
              symbol: '1 / (1 − 1/|ε_d|)',
              meaning: 'Fator de markup aplicado sobre o custo marginal (exige estritamente |ε_d| > 1 sempre que CMg > 0)',
            },
          ],
          derivationSteps: [
            '1. Derivando RT(Q) = P(Q)·Q em relação a Q: RMg = P + Q·(dP/dQ) = P·[1 + (Q/P)·(dP/dQ)] = P·(1 − 1/|ε_d|).',
            '2. Como o custo marginal é estritamente positivo (CMg > 0), a condição ótima RMg = CMg exige RMg > 0, o que implica 1 − 1/|ε_d| > 0 ⇔ |ε_d| > 1: o monopolista NUNCA opera no trecho inelástico da demanda (pois nele bastaria produzir menos para simultaneamente elevar a receita total e reduzir o custo total!). Apenas se CMg = 0 ele opera no ponto de elasticidade unitária (|ε_d| = 1).',
            '3. Rearranjando P·(1 − 1/|ε_d|) = CMg, obtém-se diretamente (P − CMg)/P = 1/|ε_d|.',
          ],
        },
        {
          kind: 'diagram',
          diagramId: 'monopoly-vs-competition-dwl',
          title: 'Figura 7.1 — Equilíbrio de Monopólio vs. Concorrência Perfeita e Peso Morto de Harberger',
          caption:
            'Ao igualar RMg = CMg em Qm < Qc e cobrar Pm > Pc sobre a curva de demanda, o monopolista apropria-se de parte do excedente do consumidor na forma de retângulo de lucro extraordinário e destrói o triângulo de Peso Morto (unidades entre Qm e Qc cujo benefício marginal supera o custo marginal, mas que deixam de ser transacionadas).',
        },
        {
          kind: 'prose',
          paragraphs: [
            'Além do Peso Morto alocativo (triângulo de Harberger), a literatura regulatória aponta dois custos sociais adicionais associados ao poder de monopólio: a Ineficiência-X de Leibenstein (afrouxamento da disciplina interna de redução de custos pela ausência de pressão competitiva, deslocando os custos reais acima da fronteira tecnológica mínima) e as atividades de Rent-Seeking analisadas por Tullock e Posner (gasto improdutivo de recursos reais em lobby, litígios e barreiras regulatórias para conquistar ou preservar a renda monopolista, podendo dissipar socialmente até mesmo o retângulo de lucro transferido).',
            'Quando o detentor de poder de mercado consegue identificar diferentes disposições a pagar e impedir a revenda (arbitragem) entre compradores, ele pode ampliar seus lucros praticando discriminação de preços, sistematizada por Arthur Cecil Pigou em três graus:',
          ],
        },
        {
          kind: 'callout',
          tone: 'axiom',
          title: 'Taxonomia de Pigou: Discriminação de Preços de 1º, 2º e 3º Graus',
          body: [
            '1º Grau (Discriminação Perfeita): a firma conhece e cobra exatamente o preço máximo de reserva de cada unidade/consumidor. O excedente do consumidor cai a ZERO (100% capturado como lucro), porém a firma expande a produção até a última unidade cuja disposição a pagar iguala o custo marginal (P_marginal = CMg, Q = Q_competitivo), ELIMINANDO totalmente o peso morto (resultado Pareto-eficiente!).',
            '2º Grau (Tarifação Não Linear / Autosseleção): a firma não observa o tipo individual ex ante, mas oferece um menu de blocos quantitativos, pacotes de qualidade ou tarifa em duas partes (T = F + p·q, como assinatura fixa + tarifa por kWh ou m³) desenhado para que os próprios consumidores se autosselecionem pelo volume ou versão adquirida.',
            '3º Grau (Segmentação de Grupos Observáveis): a firma separa consumidores em mercados distintos por características verificáveis (estudantes, idosos, horários de ponta vs. fora de ponta, regiões) e iguala a receita marginal de cada grupo ao custo marginal comum: RMg₁ = RMg₂ = CMg ⇒ P₁·(1 − 1/|ε₁|) = P₂·(1 − 1/|ε₂|). Logo, paga preço MAIS ALTO o grupo cuja demanda é MENOS ELÁSTICA (|ε| menor).',
          ],
        },
      ],
    },
    {
      id: 'oligopolio-jogos-concentracao',
      code: '7.4',
      title: 'Oligopólio, Interação Estratégica (Cournot, Stackelberg, Bertrand) e Concentração (HHI)',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Entre a concorrência perfeita e o monopólio situam-se as duas estruturas de concorrência imperfeita multipolar. Na Concorrência Monopolística (Chamberlin), há grande número de empresas e livre entrada, mas cada firma oferta uma variedade diferenciada (restaurantes, vestuário, cosméticos), o que lhe confere uma curva de demanda individual negativamente inclinada; no longo prazo, a entrada de novas variedades desloca a demanda residual até tangenciar o trecho decrescente do Custo Médio (P = CMe > CMg), resultando em lucro econômico zero, markup positivo e excesso de capacidade instalada (produção aquém da Escala Mínima Eficiente, contrabalançada pelo ganho de bem-estar da diversidade de escolha).',
            'No Oligopólio, por sua vez, um pequeno número de empresas protegidas por barreiras à entrada domina a oferta (telecomunicações móveis, aviação comercial, cimento, bancos de varejo), instaurando a interdependência estratégica: o lucro de cada firma depende não apenas de sua própria decisão de preço ou quantidade, mas das reações das rivais. A ferramenta analítica padrão é o Equilíbrio de Nash — perfil de estratégias no qual nenhuma empresa tem incentivo unilateral a desviar, dada a estratégia escolhida pelas concorrentes. Os modelos canônicos distinguem-se pela variável estratégica (quantidade vs. preço) e pela cronologia do jogo (simultâneo vs. sequencial):',
            'No Duopólio de Cournot (1838), duas firmas produzem um bem homogêneo e escolhem simultaneamente suas quantidades (q₁, q₂), deixando que o preço de mercado ajuste-se pela demanda inversa P(q₁ + q₂). Cada firma maximiza seu lucro tomando a produção da rival como dada, o que gera sua Função de Reação (ou melhor resposta) q₁* = R₁(q₂), negativamente inclinada (quantidades são substitutos estratégicos: quanto mais a rival produz, menor é a demanda residual e menor a produção ótima própria). O equilíbrio de Cournot-Nash ocorre na interseção das duas curvas de reação, gerando quantidade agregada maior que a de monopólio e menor que a competitiva (Q_monopólio < Q_Cournot < Q_concorrência) e preço intermediário (P_monopólio > P_Cournot > CMg). À medida que o número N de firmas simétricas em Cournot cresce (N → ∞), o preço converge monotonicamente para o custo marginal.',
          ],
        },
        {
          kind: 'diagram',
          diagramId: 'oligopoly-cournot-reaction',
          title: 'Figura 7.2 — Funções de Reação no Duopólio de Cournot vs. Liderança de Stackelberg e Cartel',
          caption:
            'A interseção das funções de reação R₁(q₂) e R₂(q₁) define o Equilíbrio de Cournot-Nash. Em Stackelberg, a líder escolhe o ponto sobre a curva de reação da seguidora que tangencia sua curva de isolucro mais baixa, expandindo sua produção e reduzindo a da rival; já o Cartel (colusão) restringe a soma q₁ + q₂ ao nível de monopólio, mas fica fora de ambas as curvas de reação, incentivando desvios unilaterais.',
        },
        {
          kind: 'prose',
          paragraphs: [
            'No Modelo de Stackelberg (1934), a competição também ocorre em quantidades, mas o jogo é sequencial com informação perfeita: a firma líder compromete-se primeiro e irreversivelmente com q₁, sabendo por indução retroativa (Equilíbrio Perfeito em Subjogos) que a seguidora reagirá ao longo de q₂ = R₂(q₁). Ao substituir R₂(q₁) diretamente em sua função objetivo, a líder desfruta de vantagem do primeiro movimento (first-mover advantage): produz mais e lucra mais do que em Cournot, forçando a seguidora a retrair-se, com volume total da indústria superior e preço inferior aos de Cournot (Q_Stackelberg > Q_Cournot e P_Stackelberg < P_Cournot).',
            'Já no Modelo de Bertrand (1883), firmas com produtos perfeitamente homogêneos, custos marginais constantes e idênticos (CMg₁ = CMg₂ = c) e sem restrição de capacidade escolhem simultaneamente seus preços. Como todos os consumidores migram integralmente para quem cobrar um centavo a menos, qualquer preço acima de c desencadeia guerra de cortes (undercutting) até o único Equilíbrio de Nash: P₁* = P₂* = c, com lucro econômico zero! Esse resultado surpreendente — bastam duas firmas para reproduzir integralmente a eficiência alocativa da concorrência perfeita — é conhecido como Paradoxo de Bertrand. Na prática, oligopólios escapam do paradoxo mediante diferenciação de produtos, restrições de capacidade física (modelo de Kreps-Scheinkman, que restaura resultados tipo Cournot), assimetria de custos ou interação repetida infinitamente.',
            'Quando as firmas tentam formar um Cartel (colusão explícita), elas coordenam cotas para igualar a soma das produções à quantidade de monopólio e dividir o lucro máximo conjunto. Contudo, em um jogo estático de rodada única, o cartel configura um clássico Dilema dos Prisioneiros: no ponto colusivo P > CMg, a receita marginal individual de cada membro supera o custo marginal, criando forte tentação unilateral de trapacear (vender secretamente acima da cota). A colusão tácita só se sustenta como equilíbrio em jogos repetidos (Teorema Popular / Folk Theorem) com estratégias de gatilho (grim trigger ou tit-for-tat) quando as firmas são suficientemente pacientes (fator de desconto intertemporal δ elevado), o número de participantes é pequeno, os preços são transparentes e os produtos homogêneos. Por fim, o modelo tradicional da Demanda Quebrada de Sweezy explica a rigidez de preços em oligopólios não colusivos: cada firma acredita que as rivais acompanharão cortes de preço (tornando a demanda pouco elástica abaixo do preço vigente), mas não acompanharão aumentos (tornando a demanda muito elástica acima dele), o que gera um salto vertical (descontinuidade) na curva de Receita Marginal pelo qual oscilações moderadas do CMg não alteram o preço ótimo.',
            'Na regulação antitruste e controle de estruturas conduzido pelo CADE (Lei nº 12.529/2011 e Guia de Análise de Atos de Concentração Horizontal — Guia H), o grau de concentração de um mercado relevante é aferido pela Razão de Concentração das k maiores empresas (CR_k, tipicamente CR4) e, sobretudo, pelo Índice de Herfindahl-Hirschman (HHI), que pondera mais fortemente a assimetria de tamanhos ao elevar ao quadrado a participação de todas as firmas:',
          ],
        },
        {
          kind: 'formula',
          label: 'Índices de Concentração CR₄, Herfindahl-Hirschman (HHI) e Variação em Fusões (ΔHHI)',
          expression:
            'CR₄ = s₁ + s₂ + s₃ + s₄     |     HHI = ∑ᵢ₌₁ᴺ sᵢ²  ∈ (0, 10.000]     |     ΔHHI = (s₁ + s₂)² − (s₁² + s₂²) = 2 · s₁ · s₂',
          legend: [
            {
              symbol: 'sᵢ',
              meaning: 'Participação de mercado (market share) da firma i expressa em pontos percentuais de 0 a 100 (ex.: 30% ⇒ sᵢ = 30)',
            },
            {
              symbol: 'HHI',
              meaning: 'Soma dos quadrados de todas as N firmas do mercado relevante: tende a 0 em concorrência atomizada e atinge 10.000 (= 100²) no monopólio puro',
            },
            {
              symbol: 'ΔHHI',
              meaning: 'Acréscimo exato no HHI provocado pela fusão horizontal entre duas firmas com participações pré-operação s₁ e s₂',
            },
          ],
          derivationSteps: [
            '1. Faixas de triagem do Guia H do CADE: (i) Mercados não concentrados: HHI pós-operação < 1.500 (em regra não geram preocupações horizontais); (ii) Mercados moderadamente concentrados: 1.500 ≤ HHI ≤ 2.500, suscitando análise aprofundada quando ΔHHI > 200 (ou zona de atenção a partir de ΔHHI > 100); (iii) Mercados altamente concentrados: HHI > 2.500, nos quais operações com ΔHHI > 200 (ou entre 100 e 200) geram presunção relativa de aumento de poder de mercado.',
            '2. Vantagem do HHI sobre o CR₄: o CR₄ é insensível à distribuição interna entre as 4 líderes e à cauda do mercado (quatro firmas de 20% cada e uma líder de 77% com três rivais de 1% têm ambas CR₄ = 80%, mas seus HHIs são radicalmente distintos: 1.600 contra mais de 5.930!).',
          ],
        },
        {
          kind: 'callout',
          tone: 'example',
          title: 'Aplicação Prática Antitruste: Cálculo Instantâneo de HHI e ΔHHI no Guia H do CADE',
          body: [
            'Considere um mercado relevante de transporte aquaviário composto por 5 empresas com participações de 35%, 25%, 20%, 10% e 10%. O índice pré-fusão é HHI_pré = 35² + 25² + 20² + 10² + 10² = 1.225 + 625 + 400 + 100 + 100 = 2.450 pontos (moderadamente concentrado).',
            'Se a 3ª colocada (20%) adquirir uma das firmas de 10%, não é preciso recalcular todo o somatório para achar a variação: basta aplicar ΔHHI = 2 × 20 × 10 = 400 pontos! O mercado salta para HHI_pós = 2.450 + 400 = 2.850 pontos (> 2.500, altamente concentrado) com ΔHHI = 400 (> 200), disparando presunção de nexo causal de concentração unilateral ou coordenada que só poderá ser afastada no CADE se comprovadas entrada tempestiva/provável/suficiente, rivalidade efetiva ou eficiências econômicas líquidas repassáveis ao consumidor.',
          ],
        },
        {
          kind: 'table',
          caption: 'Quadro 7.1 — Síntese Comparativa das Estruturas Clássicas de Mercado',
          headers: [
            'Dimensão Analítica',
            'Concorrência Perfeita',
            'Concorrência Monopolística',
            'Oligopólio (Cournot / Bertrand / Stackelberg)',
            'Monopólio (Puro ou Natural)',
          ],
          rows: [
            [
              'Número de Firmas',
              'Muito grande (atomicidade)',
              'Grande (pulverizado em nichos)',
              'Pequeno (poucos players dominantes)',
              'Uma única firma (100% do mercado)',
            ],
            [
              'Natureza do Produto',
              'Estritamente homogêneo',
              'Diferenciado (substitutos próximos, não perfeitos)',
              'Homogêneo (cimento, aço) ou diferenciado (autos, telecom)',
              'Único, sem substitutos próximos',
            ],
            [
              'Barreiras à Entrada',
              'Nenhuma (livre mobilidade)',
              'Nenhuma ou muito baixas',
              'Elevadas (escala, capital, espectro, rede)',
              'Intransponíveis (legais, subaditividade, insumos)',
            ],
            [
              'Poder sobre o Preço (Lerner)',
              'Nulo: tomadora de preço (L = 0)',
              'Limitado pela elasticidade da variedade (L > 0)',
              'Nulo em Bertrand homogêneo; positivo em Cournot/Stackelberg/Cartel',
              'Máximo: L = (P − CMg)/P = 1/|ε_d|',
            ],
            [
              'Condição de Ótimo',
              'P = RMg = CMg',
              'P > RMg = CMg',
              'Interação estratégica (Equilíbrio de Nash)',
              'P > RMg = CMg (sempre onde |ε_d| ≥ 1)',
            ],
            [
              'Lucro Econômico e Eficiência (LP)',
              'Π = 0; eficiência produtiva (P = CMe_min) e alocativa (P = CMg)',
              'Π = 0 (tangência P = CMe > CMe_min); excesso de capacidade e P > CMg',
              'Π ≥ 0 persistente pelas barreiras; peso morto salvo em Bertrand puro',
              'Π ≥ 0; peso morto (exceto sob discriminação perfeita de 1º grau ou regulação)',
            ],
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 't07-q01',
      number: 1,
      topic: 'Subaditividade estrita e monopólio natural',
      sourceLabel: 'CEBRASPE — ANATEL / Especialista em Regulação',
      prompt:
        'Na teoria econômica da regulação de indústrias de infraestrutura e serviços públicos em rede, a caracterização formal rigorosa de um monopólio natural uniproduto ou multiproduto fundamenta-se na relação entre tecnologia de custos e demanda relevante. A esse respeito, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q01-a',
          letter: 'a',
          label:
            'A existência de economias de escala em todos os níveis de produto é condição necessária e suficiente para configurar um monopólio natural.',
          correct: false,
          whyWrong:
            'Economias de escala globais são condição suficiente (no caso uniproduto), mas não são condição necessária para a subaditividade estrita.',
          reasoning:
            'Uma função custo pode já estar no início do trecho crescente do CMeLP e ainda assim ser estritamente subaditiva para a demanda de mercado Q.',
          commentary:
            'Incorreta. Pegadinha clássica de agências reguladoras: economias de escala até Q garantem subaditividade no caso uniproduto (suficiência), mas não são necessárias, pois a subaditividade pode persistir ligeiramente após a Escala Mínima Eficiente.',
        },
        {
          id: 't07-q01-b',
          letter: 'b',
          label:
            'O monopólio natural caracteriza-se sempre que o custo marginal supera o custo médio ao longo de toda a faixa de operação da concessionária.',
          correct: false,
          whyWrong:
            'Quando CMg > CMe em toda a faixa, o custo médio é continuamente crescente (deseconomias globais de escala), o que favorece a fragmentação competitiva.',
          reasoning:
            'Tipicamente, no monopólio natural com altos custos fixos de rede, observa-se CMg < CMe na maior parte da faixa relevante.',
          commentary:
            'Incorreta. Se o custo marginal estivesse permanentemente acima do custo médio desde a origem, haveria deseconomias de escala severas e múltiplas firmas pequenas seriam mais eficientes.',
        },
        {
          id: 't07-q01-c',
          letter: 'c',
          label:
            'A condição necessária e suficiente para um monopólio natural é a subaditividade estrita da função custo na demanda relevante, significando que uma única firma produz o vetor total de bens a custo menor do que qualquer combinação de duas ou mais firmas.',
          correct: true,
          whyWrong:
            'Alternativa correta — define com precisão matemática e regulatória a condição de Baumol, Panzar e Willig: C(∑qᵢ) < ∑C(qᵢ).',
          reasoning:
            'A subaditividade estrita C(∑qᵢ) < ∑C(qᵢ) captura tanto economias de escala (uniproduto) quanto economias de escopo (multiproduto) exatamente no volume demandado.',
          commentary:
            'Correta. A subaditividade estrita da função custo para o volume demandado pelo mercado é a definição exata (necessária e suficiente) do monopólio natural, justificando a eficiência produtiva de um único operador regulado.',
        },
        {
          id: 't07-q01-d',
          letter: 'd',
          label:
            'Um mercado que hoje configura monopólio natural permanecerá indefinidamente como monopólio natural independentemente de deslocamentos expansivos da demanda ou inovações tecnológicas.',
          correct: false,
          whyWrong:
            'O caráter natural do monopólio depende da posição da curva de demanda relativamente à Escala Mínima Eficiente e da tecnologia vigente.',
          reasoning:
            'Crescimento expressivo da demanda ou mudança tecnológica que reduza custos fixos (como a telefonia móvel frente à telefonia fixa comutada) pode extinguir o monopólio natural.',
          commentary:
            'Incorreta. A subaditividade é avaliada no nível da demanda de mercado: expansões da demanda para muito além da EME ou novas tecnologias com menor custo fixo permitem introduzir competição.',
        },
        {
          id: 't07-q01-e',
          letter: 'e',
          label:
            'No caso multiproduto, a presença isolada de economias de escala específicas em cada produto é suficiente para garantir a subaditividade conjunta, mesmo diante de severas deseconomias de escopo.',
          correct: false,
          whyWrong:
            'No caso multiproduto, deseconomias de escopo podem tornar mais barato separar cada produto em firmas especializadas distintas.',
          reasoning:
            'Para firmas multiproduto, economias de escala produto-específicas não bastam sem complementaridade de custos (economias de escopo / trans-ray convexity).',
          commentary:
            'Incorreta. Em firmas multiproduto, se houver fortes deseconomias de escopo — C(q_A, q_B) > C(q_A, 0) + C(0, q_B) —, firmas especializadas em cada bem terão custo menor que um monopolista integrado.',
        },
      ],
      masterSolution:
        'Segundo Baumol, Panzar e Willig (1982), um setor constitui monopólio natural se, e somente se, sua função custo for estritamente subaditiva para a quantidade (ou cesta multiproduto) demandada pelo mercado: C(∑qᵢ) < ∑C(qᵢ). No caso uniproduto, economias de escala implicam subaditividade, mas a recíproca não é obrigatoriamente verdadeira nas vizinhanças acima da Escala Mínima Eficiente.',
    },
    {
      id: 't07-q02',
      number: 2,
      topic: 'Concorrência perfeita: operação no curto prazo e equilíbrio de longo prazo',
      sourceLabel: 'FGV — STN / Auditor Federal de Finanças e Controle',
      prompt:
        'Considere uma firma inserida em um mercado perfeitamente competitivo cuja função de custo econômico total de curto prazo é dada por CT(q) = 162 + 10q + 2q², em que q representa a quantidade produzida. Sabendo que o preço vigente no mercado de curto prazo é P = 34, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q02-a',
          letter: 'a',
          label:
            'A firma deve encerrar imediatamente suas operações no curto prazo (q = 0), pois ao preço P = 34 incorreria em prejuízo econômico de 90.',
          correct: false,
          whyWrong:
            'Se fechar no curto prazo, o prejuízo será igual ao custo fixo (−162), que é pior do que o prejuízo operando (−90), pois P = 34 supera o CVMe.',
          reasoning:
            'Em q* = 6, CVMe(6) = 10 + 2(6) = 22 < 34. Operando, a firma gera excedente sobre custos variáveis de (34 − 22)×6 = 72 para abater parte do custo fixo de 162.',
          commentary:
            'Incorreta. Ter prejuízo econômico não implica fechar no curto prazo: como P = 34 > CVMe(6) = 22, produzir q = 6 reduz a perda de −162 (fechada) para −90 (operando).',
        },
        {
          id: 't07-q02-b',
          letter: 'b',
          label:
            'No curto prazo, a firma permanece operando e produz q* = 6 unidades com prejuízo econômico de 90; caso a mesma estrutura tecnológica represente plantas replicáveis no longo prazo, o preço de equilíbrio de longo prazo será P_LP = 46.',
          correct: true,
          whyWrong:
            'Alternativa correta — ambos os cálculos algébricos (q* = 6 com Π = −90 > −CF no curto prazo, e CMe_min = 46 em q = 9 no longo prazo) são exatos.',
          reasoning:
            'Curto prazo: CMg = 10 + 4q = 34 ⇒ q* = 6; RT = 204 e CT = 162 + 60 + 72 = 294 ⇒ Π = −90, operando pois P = 34 > CVMe(6) = 22. Longo prazo: CMe = CMg ⇒ 162/q + 10 + 2q = 10 + 4q ⇒ q² = 81 ⇒ q_LP = 9 e P_LP = 10 + 4(9) = 46.',
          commentary:
            'Correta. Igualando P = CMg (34 = 10 + 4q) obtém-se q* = 6, RT = 204, CV = 132 (< RT, logo opera!) e Π = 204 − 294 = −90. No longo prazo, a saída de firmas eleva o preço até CMe_min: 162/q = 2q ⇒ q = 9 e P_LP = 46.',
        },
        {
          id: 't07-q02-c',
          letter: 'c',
          label:
            'A firma maximiza lucro produzindo q* = 8,5 unidades, ponto em que o preço iguala o custo variável médio.',
          correct: false,
          whyWrong:
            'A firma competitiva iguala o preço ao Custo Marginal (P = CMg), e jamais ao Custo Variável Médio.',
          reasoning:
            'Igualar P = CVMe (34 = 10 + 2q ⇒ q = 12) zeraria todo o excedente sobre custos variáveis em vez de maximizá-lo.',
          commentary:
            'Incorreta. A condição de primeira ordem de maximização de lucro exige P = CMg (10 + 4q = 34 ⇒ q* = 6), não P = CVMe.',
        },
        {
          id: 't07-q02-d',
          letter: 'd',
          label:
            'O ponto de fechamento de curto prazo dessa firma ocorre para qualquer preço inferior a P = 46.',
          correct: false,
          whyWrong:
            'P = 46 é o mínimo do Custo Total Médio (limiar de lucro econômico zero e saída no longo prazo), não o mínimo do Custo Variável Médio.',
          reasoning:
            'Como CVMe(q) = 10 + 2q tem limite inferior igual a 10 quando q → 0, a firma opera no curto prazo para qualquer P > 10.',
          commentary:
            'Incorreta. Confunde o limiar de saída no longo prazo (CMe_min = 46) com o ponto de fechamento no curto prazo (CVMe_min = 10). Para 10 < P < 46, a firma opera no curto prazo amortizando custos fixos.',
        },
        {
          id: 't07-q02-e',
          letter: 'e',
          label:
            'Ao produzir q* = 6 unidades ao preço P = 34, a firma obtém lucro econômico positivo igual a 72.',
          correct: false,
          whyWrong:
            'O valor 72 corresponde ao excedente do produtor de curto prazo (RT − CV = 204 − 132), que não desconta o custo fixo de 162.',
          reasoning:
            'O lucro econômico exige subtrair também o custo fixo: Π = (RT − CV) − CF = 72 − 162 = −90.',
          commentary:
            'Incorreta. O montante 72 é a quase-renda / excedente do produtor no curto prazo (RT − CV); subtraindo o custo fixo de 162, o lucro econômico é −90.',
        },
      ],
      masterSolution:
        'Em concorrência perfeita, P = CMg ⇒ 34 = 10 + 4q ⇒ q* = 6. Nessa quantidade, RT = 204, CV = 60 + 72 = 132 e CT = 162 + 132 = 294, gerando prejuízo econômico de 90. Como RT (204) > CV (132) — isto é, P = 34 > CVMe(6) = 22 —, operar poupa 72 em comparação a fechar (−162). No longo prazo, a saída de firmas eleva o preço até o mínimo do CMe: 162/q + 10 + 2q = 10 + 4q ⇒ q_LP = 9 e P_LP = 46.',
    },
    {
      id: 't07-q03',
      number: 3,
      topic: 'Lucro econômico zero vs. lucro normal no equilíbrio competitivo',
      sourceLabel: 'CEBRASPE — ANTT / Especialista em Regulação',
      prompt:
        'Acerca do equilíbrio de longo prazo de uma indústria em concorrência perfeita com firmas idênticas e preços de fatores constantes, assinale a opção CORRETA:',
      options: [
        {
          id: 't07-q03-a',
          letter: 'a',
          label:
            'Como o lucro econômico no equilíbrio de longo prazo é igual a zero, os empresários e detentores de capital não recebem nenhuma remuneração financeira pelo capital investido.',
          correct: false,
          whyWrong:
            'Lucro econômico zero significa que o lucro contábil cobre integralmente o custo de oportunidade do capital próprio (lucro normal positivo).',
          reasoning:
            'O custo econômico já embute a remuneração normal do capital e do empresário nos custos implícitos.',
          commentary:
            'Incorreta. Quando o lucro econômico é nulo, a empresa aufere exatamente o lucro normal (igual ao retorno alternativo de mercado sobre o capital investido), mantendo-se solvente e atrativa.',
        },
        {
          id: 't07-q03-b',
          letter: 'b',
          label:
            'As firmas operam com excesso de capacidade instalada, situando-se no ramo decrescente da curva de custo médio de longo prazo.',
          correct: false,
          whyWrong:
            'Excesso de capacidade (tangência no ramo decrescente do CMe) é propriedade da concorrência monopolística, não da concorrência perfeita.',
          reasoning:
            'Como a demanda individual competitiva é horizontal, a tangência com o CMeLP só pode ocorrer exatamente em seu ponto de mínimo (Escala Mínima Eficiente).',
          commentary:
            'Incorreta. O teorema do excesso de capacidade pertence à concorrência monopolística (demanda inclinada tangenciando o CMe decrescente); na concorrência perfeita a firma produz exatamente no mínimo do CMeLP.',
        },
        {
          id: 't07-q03-c',
          letter: 'c',
          label:
            'O Índice de Lerner das firmas sobreviventes assume valor igual a 1, refletindo máxima eficiência competitiva.',
          correct: false,
          whyWrong:
            'Na concorrência perfeita P = CMg, o que torna o numerador (P − CMg) igual a zero e, portanto, L = 0.',
          reasoning:
            'L = (P − CMg)/P mede poder de mercado (afastamento competitivo), não eficiência; L → 1 indica poder monopolista extremo.',
          commentary:
            'Incorreta. Como P = CMg na concorrência perfeita, o Índice de Lerner é identicamente igual a zero (ausência absoluta de poder de mercado).',
        },
        {
          id: 't07-q03-d',
          letter: 'd',
          label:
            'O preço iguala simultaneamente o custo marginal de longo prazo e o valor mínimo do custo médio de longo prazo, assegurando eficiência alocativa, eficiência produtiva e remuneração normal aos fatores.',
          correct: true,
          whyWrong:
            'Alternativa correta — sintetiza a dupla eficiência do equilíbrio competitivo de longo prazo (P = CMgLP = CMeLP_min) e o conceito de lucro normal.',
          reasoning:
            'A maximização individual impõe P = CMgLP (eficiência alocativa) e a livre entrada/saída impõe P = CMeLP (Π = 0); ambas só coexistem no ponto mínimo do CMeLP (eficiência produtiva).',
          commentary:
            'Correta. No longo prazo competitivo vale a tripla igualdade P = RMg = CMgLP = CMeLP_min: cada bem é fabricado ao menor custo unitário possível, todas as trocas socialmente benéficas ocorrem e os fatores recebem o lucro normal.',
        },
        {
          id: 't07-q03-e',
          letter: 'e',
          label:
            'Um aumento permanente na demanda de mercado elevará definitivamente o lucro econômico unitário de longo prazo das firmas, mesmo com preços constantes dos insumos.',
          correct: false,
          whyWrong:
            'Em uma indústria de custos constantes, o choque positivo de demanda é integralmente absorvido no longo prazo pela entrada de novas firmas ao mesmo preço CMeLP_min.',
          reasoning:
            'No curto prazo P sobe e Π > 0, mas essa rentabilidade extraordinária atrai entrantes até que P retorne a CMeLP_min e Π volte a zero.',
          commentary:
            'Incorreta. Com custos constantes dos fatores, a curva de oferta de longo prazo da indústria é horizontal à altura CMeLP_min: o aumento de demanda expande apenas o número de firmas e a quantidade agregada, restaurando Π = 0.',
        },
      ],
      masterSolution:
        'No equilíbrio de longo prazo sob concorrência perfeita, a otimização de cada firma garante P = CMgLP (eficiência alocativa) e o livre fluxo de entrada e saída zera o lucro econômico extraordinário, impondo P = CMeLP. Como o CMg cruza o CMe exatamente em seu ponto mínimo, vigora P = CMgLP = CMeLP_min (eficiência produtiva), remunerando todos os insumos pelo seu custo de oportunidade (lucro normal).',
    },
    {
      id: 't07-q04',
      number: 4,
      topic: 'Índice de Lerner e regra do markup no monopólio',
      sourceLabel: 'FGV — CADE / Analista',
      prompt:
        'Um monopolista não discriminador opera com custo marginal constante igual a R$ 60,00 por unidade e defronta-se, no entorno do ponto de maximização de lucro, com uma demanda cuja elasticidade-preço é ε_d = −2,5. Nessas condições, o preço ótimo cobrado pelo monopolista e o respectivo Índice de Lerner (L) são:',
      options: [
        {
          id: 't07-q04-a',
          letter: 'a',
          label: 'Preço ótimo P* = R$ 100,00 e Índice de Lerner L = 0,40.',
          correct: true,
          whyWrong:
            'Alternativa correta — aplica com exatidão L = 1/|ε_d| = 1/2,5 = 0,40 e P* = CMg / (1 − L) = 60 / 0,60 = R$ 100,00.',
          reasoning:
            'Pela condição de ótimo do monopolista, L = (P − CMg)/P = 1/|ε_d| = 1/2,5 = 0,40. Logo, (P − 60)/P = 0,40 ⇒ 0,60·P = 60 ⇒ P* = R$ 100,00.',
          commentary:
            'Correta. O Índice de Lerner ótimo iguala o inverso do módulo da elasticidade: L = 1/2,5 = 0,40 (margem de 40% sobre o preço final). Pela regra do markup, P* = 60 / (1 − 0,40) = R$ 100,00.',
        },
        {
          id: 't07-q04-b',
          letter: 'b',
          label: 'Preço ótimo P* = R$ 84,00 e Índice de Lerner L = 0,40.',
          correct: false,
          whyWrong:
            'Calculou erroneamente P = CMg · (1 + 0,40) = 84, confundindo margem sobre o preço final com margem percentual sobre o custo.',
          reasoning:
            'Se P fosse 84 e CMg = 60, o índice de Lerner seria (84 − 60)/84 = 24/84 ≈ 0,2857 ≠ 0,40.',
          commentary:
            'Incorreta. Erro aritmético frequente em prova: o Índice de Lerner divide (P − CMg) por P, não por CMg. Assim, P = CMg / (1 − L) = 60 / 0,6 = 100, e não 60 × 1,4 = 84.',
        },
        {
          id: 't07-q04-c',
          letter: 'c',
          label: 'Preço ótimo P* = R$ 150,00 e Índice de Lerner L = 0,60.',
          correct: false,
          whyWrong:
            'Inverteu o complemento da elasticidade, atribuindo L = 1 − 1/2,5 = 0,60 em vez de L = 1/2,5 = 0,40.',
          reasoning:
            'Quanto mais elástica a demanda (maior |ε_d|), menor o poder de mercado L = 1/|ε_d|.',
          commentary:
            'Incorreta. Trocou L por (1 − L): o fator 0,60 corresponde à razão CMg/P = 1 − 1/|ε_d|, enquanto o Índice de Lerner é L = 1/|ε_d| = 0,40.',
        },
        {
          id: 't07-q04-d',
          letter: 'd',
          label: 'Preço ótimo P* = R$ 60,00 e Índice de Lerner L = 0,00, pois |ε_d| > 1 indica mercado perfeitamente elástico.',
          correct: false,
          whyWrong:
            'Elasticidade igual a 2,5 em módulo é elástica, mas finita; demanda perfeitamente elástica exigiria |ε_d| → ∞.',
          reasoning:
            'Todo monopolista com CMg > 0 opera onde 1 < |ε_d| < ∞, obtendo markup estritamente positivo.',
          commentary:
            'Incorreta. Ter |ε_d| = 2,5 > 1 não significa concorrência perfeita (que exige |ε_d| → ∞), mas apenas que o monopolista está, como sempre deve estar, no ramo elástico da demanda.',
        },
        {
          id: 't07-q04-e',
          letter: 'e',
          label: 'Preço ótimo P* = R$ 100,00, mas o monopolista aumentaria seu lucro reduzindo a oferta até atingir um ponto com |ε_d| = 0,5.',
          correct: false,
          whyWrong:
            'Reduzir a quantidade desloca o ponto para cima e para a esquerda na demanda, onde a elasticidade em módulo aumenta (não diminui), e jamais é ótimo operar com |ε_d| = 0,5 < 1.',
          reasoning:
            'Quando |ε_d| < 1, a receita marginal é negativa (RMg < 0), sendo impossível igualá-la a CMg = 60 > 0.',
          commentary:
            'Incorreta. Em um ponto com |ε_d| = 0,5 (trecho inelástico), a RMg seria negativa (−P < 0), violando frontalmente a condição de maximização RMg = CMg = 60.',
        },
      ],
      masterSolution:
        'Pela condição de maximização de lucro do monopolista, RMg = P·(1 − 1/|ε_d|) = CMg. Isolando o Índice de Lerner, obtém-se L = (P − CMg)/P = 1/|ε_d| = 1/2,5 = 0,40. Aplicando a fórmula do markup ótimo: P* = CMg / (1 − 1/|ε_d|) = 60 / (1 − 0,40) = 60 / 0,60 = R$ 100,00.',
    },
    {
      id: 't07-q05',
      number: 5,
      topic: 'Peso morto do monopólio e ausência de curva de oferta',
      sourceLabel: 'CEBRASPE — ANEEL / Especialista em Regulação',
      prompt:
        'Suponha um mercado cuja demanda inversa seja expressa por P = 120 − 2Q e cujo custo marginal e médio de produção seja constante e igual a CMg = CMe = 20. Comparando o equilíbrio sob monopólio puro (preço uniforme) com o referencial de concorrência perfeita (P = CMg), assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q05-a',
          letter: 'a',
          label:
            'A curva de oferta do monopolista coincide com a reta horizontal P = 20, produzindo Q_m = 50 unidades.',
          correct: false,
          whyWrong:
            'O monopolista não possui curva de oferta e restringe sua produção para Q_m = 25 unidades (metade da quantidade competitiva Q_c = 50).',
          reasoning:
            'A decisão ótima do monopolista depende conjuntamente do custo marginal e da inclinação/elasticidade da demanda via RMg = 120 − 4Q = 20 ⇒ Q_m = 25.',
          commentary:
            'Incorreta. Não existe curva de oferta no monopólio, e a quantidade maximizadora de lucro do monopolista é Q_m = 25 (ao preço P_m = 70), não Q_c = 50.',
        },
        {
          id: 't07-q05-b',
          letter: 'b',
          label:
            'O peso morto (perda irrecuperável de eficiência) gerado pelo monopólio é igual a 1.250 unidades monetárias.',
          correct: false,
          whyWrong:
            'O valor 1.250 corresponde ao retângulo de lucro do monopolista [(70 − 20) × 25], e não à área do triângulo de peso morto.',
          reasoning:
            'O triângulo de Harberger tem base (Q_c − Q_m) = 25 e altura (P_m − CMg) = 50, logo sua área é (50 × 25)/2 = 625.',
          commentary:
            'Incorreta. Esqueceu de dividir a área do triângulo por 2 (ou confundiu o lucro transferido ao monopolista, igual a 50 × 25 = 1.250, com o peso morto, que é 625).',
        },
        {
          id: 't07-q05-c',
          letter: 'c',
          label:
            'A perda total de excedente do consumidor provocada pela monopolização é integralmente destruída como peso morto para a sociedade.',
          correct: false,
          whyWrong:
            'Apenas parte da perda do consumidor vira peso morto (625); a outra parcela (1.250) é transferência distributiva para o excedente do produtor.',
          reasoning:
            'O excedente do consumidor cai de 2.500 (na concorrência) para 625 (no monopólio): queda de 1.875, dos quais 1.250 viram lucro do monopolista e 625 são peso morto.',
          commentary:
            'Incorreta. Da perda de 1.875 sofrida pelos consumidores, dois terços (1.250) são transferidos como renda extraordinária ao produtor, e apenas um terço (625) constitui perda líquida de bem-estar social.',
        },
        {
          id: 't07-q05-d',
          letter: 'd',
          label:
            'No equilíbrio de monopólio, o preço cobrado é P_m = 60 e a quantidade transacionada é Q_m = 30.',
          correct: false,
          whyWrong:
            'Em Q = 30, RMg = 120 − 4(30) = 0, o que só seria ótimo se o custo marginal fosse zero (maximização da receita bruta, não do lucro).',
          reasoning:
            'Com CMg = 20, a condição RMg = CMg impõe 120 − 4Q = 20 ⇒ 4Q = 100 ⇒ Q_m = 25 e P_m = 120 − 2(25) = 70.',
          commentary:
            'Incorreta. O par (Q = 30, P = 60) maximiza a Receita Total (RMg = 0), ignorando o custo marginal positivo de 20; o ótimo de lucro ocorre em Q_m = 25 e P_m = 70.',
        },
        {
          id: 't07-q05-e',
          letter: 'e',
          label:
            'O monopolista não possui curva de oferta, fixa Q_m = 25 ao preço P_m = 70, obtém lucro econômico de 1.250 e impõe à sociedade um peso morto igual a 625.',
          correct: true,
          whyWrong:
            'Alternativa correta — reúne a propriedade teórica da ausência de curva de oferta e os valores exatos de Q_m, P_m, lucro e peso morto.',
          reasoning:
            'Concorrência: 120 − 2Q_c = 20 ⇒ Q_c = 50, P_c = 20. Monopólio: RMg = 120 − 4Q_m = 20 ⇒ Q_m = 25, P_m = 70. Lucro = (70 − 20)×25 = 1.250; Peso morto = [(70 − 20)×(50 − 25)]/2 = 625.',
          commentary:
            'Correta. RMg = 120 − 4Q = 20 resulta em Q_m = 25 e P_m = 70 (contra Q_c = 50 e P_c = 20). O lucro monopolista é 50 × 25 = 1.250, o peso morto é (50 × 25)/2 = 625 e inexiste relação funcional de oferta independente da demanda.',
        },
      ],
      masterSolution:
        'Sob concorrência perfeita (P = CMg): 120 − 2Q_c = 20 ⇒ Q_c = 50 e P_c = 20. Sob monopólio (RMg = CMg): 120 − 4Q_m = 20 ⇒ Q_m = 25 e P_m = 120 − 50 = 70. O lucro extraordinário é (70 − 20) × 25 = 1.250 e o peso morto de Harberger mede [(P_m − CMg) × (Q_c − Q_m)] / 2 = (50 × 25) / 2 = 625. Além disso, o monopolista não possui curva de oferta.',
    },
    {
      id: 't07-q06',
      number: 6,
      topic: 'Discriminação de preços de 1º, 2º e 3º graus de Pigou',
      sourceLabel: 'FGV — EPE / Analista de Pesquisa Energética',
      prompt:
        'Na tarifação de serviços regulados, transporte aéreo, energia e mercados digitais, firmas com poder de mercado frequentemente adotam esquemas de discriminação de preços na classificação clássica de Pigou. Sobre os efeitos alocativos e distributivos dos três graus de discriminação, é CORRETO afirmar que:',
      options: [
        {
          id: 't07-q06-a',
          letter: 'a',
          label:
            'A discriminação de preços de 1º grau maximiza o peso morto da economia, pois reduz o excedente do consumidor a zero.',
          correct: false,
          whyWrong:
            'Reduzir o excedente do consumidor a zero é um efeito puramente distributivo; em termos alocativos, o 1º grau produz Q_competitivo e ZERA o peso morto.',
          reasoning:
            'O monopolista discriminador perfeito vende até a última unidade cujo preço de reserva iguala o CMg, maximizando o excedente social total.',
          commentary:
            'Incorreta. Confunde distribuição com eficiência alocativa: na discriminação perfeita (1º grau), todo o excedente vai para o produtor (EC = 0), mas a quantidade produzida é a competitiva (P_última = CMg), eliminando por completo o peso morto.',
        },
        {
          id: 't07-q06-b',
          letter: 'b',
          label:
            'Na discriminação de preços de 3º grau, o monopolista cobra preço mais elevado do grupo de consumidores cuja demanda apresenta maior elasticidade-preço em módulo.',
          correct: false,
          whyWrong:
            'Pela condição P₁(1 − 1/|ε₁|) = P₂(1 − 1/|ε₂|) = CMg, o grupo com MAIOR elasticidade (mais sensível a preço) paga preço MENOR.',
          reasoning:
            'Consumidores com demanda menos elástica (como viajantes corporativos de última hora) suportam markups maiores sem retrair fortemente o consumo.',
          commentary:
            'Incorreta. Relação invertida: na discriminação de 3º grau, paga mais caro o segmento com demanda MENOS elástica (menor |ε_d|), e recebe desconto o segmento mais sensível a preço (como estudantes).',
        },
        {
          id: 't07-q06-c',
          letter: 'c',
          label:
            'A tarifa em duas partes e os descontos por blocos de volume exemplificam a discriminação de 2º grau (autosseleção), enquanto a discriminação perfeita de 1º grau elimina o peso morto ao expandir a produção até o nível competitivo.',
          correct: true,
          whyWrong:
            'Alternativa correta — caracteriza exatamente o mecanismo de autosseleção do 2º grau e a eficiência de Pareto do 1º grau.',
          reasoning:
            'No 2º grau a firma desenha tarifas não lineares para que cada tipo escolha seu pacote; no 1º grau cobra cada disposição marginal até P(Q) = CMg, zerando o peso morto.',
          commentary:
            'Correta. Tarifas não lineares (blocos de kWh, pacotes de franquia, tarifa em duas partes) induzem autosseleção (2º grau) sem que a firma conheça o tipo de cada cliente de antemão, ao passo que o 1º grau atinge eficiência alocativa máxima (DWL = 0).',
        },
        {
          id: 't07-q06-d',
          letter: 'd',
          label:
            'A prática de discriminação de preços é plenamente viável mesmo quando os custos de transação de revenda (arbitragem) entre os compradores de diferentes faixas são nulos.',
          correct: false,
          whyWrong:
            'Se a arbitragem for livre e sem custo, os compradores que pagam o preço baixo revenderão o bem aos compradores do segmento caro, colapsando a discriminação em preço único.',
          reasoning:
            'Impedir a arbitragem secundária é uma das três condições indispensáveis para qualquer modalidade de discriminação de preços.',
          commentary:
            'Incorreta. A ausência de arbitragem (impossibilidade física, contratual ou econômica de revenda entre consumidores) é requisito indispensável para sustentar preços diferenciados.',
        },
        {
          id: 't07-q06-e',
          letter: 'e',
          label:
            'Na discriminação de 3º grau entre dois mercados com custos de entrega idênticos, o monopolista iguala os preços finais nos dois mercados e diferencia as receitas marginais.',
          correct: false,
          whyWrong:
            'O monopolista faz exatamente o oposto: iguala as receitas marginais ao custo marginal comum (RMg₁ = RMg₂ = CMg) e diferencia os preços finais conforme as elasticidades.',
          reasoning:
            'Se RMg₁ fosse maior que RMg₂, bastaria transferir uma unidade do mercado 2 para o mercado 1 para elevar o lucro total sem alterar o custo.',
          commentary:
            'Incorreta. A condição ótima de 3º grau iguala as receitas marginais nos submercados ao custo marginal (RMg₁ = RMg₂ = CMg), resultando em preços distintos sempre que |ε₁| ≠ |ε₂|.',
        },
      ],
      masterSolution:
        'A discriminação de preços exige poder de mercado, heterogeneidade de disposição a pagar e bloqueio de arbitragem. No 1º grau, captura-se todo o excedente do consumidor produzindo até P = CMg (peso morto nulo); no 2º grau, usam-se menus não lineares (tarifa em duas partes, descontos por volume) para autosseleção; no 3º grau, segmentam-se grupos observáveis igualando RMg₁ = RMg₂ = CMg, cobrando mais do grupo menos elástico.',
    },
    {
      id: 't07-q07',
      number: 7,
      topic: 'Duopólio de Cournot vs. Liderança de Stackelberg',
      sourceLabel: 'FGV — CADE / Analista',
      prompt:
        'Duas empresas (1 e 2) produzem um bem homogêneo com custos marginais constantes e idênticos CMg₁ = CMg₂ = 10 e custos fixos nulos, enfrentando a demanda inversa de mercado P = 100 − Q, onde Q = q₁ + q₂. Comparando o equilíbrio simultâneo de Cournot-Nash com o equilíbrio sequencial de Stackelberg (em que a empresa 1 atua como líder e a empresa 2 como seguidora), assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q07-a',
          letter: 'a',
          label:
            'No equilíbrio de Cournot, cada firma produz 22,5 unidades (Q = 45), reproduzindo exatamente o resultado de um cartel perfeito.',
          correct: false,
          whyWrong:
            'Q = 45 (22,5 para cada) é a solução cooperativa de cartel/monopólio, que não constitui equilíbrio de Nash em Cournot (onde cada uma produz 30 e Q = 60).',
          reasoning:
            'Se a rival produzir 22,5, a melhor resposta em Cournot é R₁(22,5) = 45 − 0,5(22,5) = 33,75 ≠ 22,5. O ponto fixo simétrico de R(q) = 45 − 0,5q é q = 30.',
          commentary:
            'Incorreta. A função de reação é q₁ = 45 − 0,5q₂; por simetria, 1,5q = 45 ⇒ q₁^C = q₂^C = 30 (Q^C = 60 e P^C = 40), volume maior que o de cartel (Q^M = 45).',
        },
        {
          id: 't07-q07-b',
          letter: 'b',
          label:
            'Em Cournot cada firma produz 30 unidades (Q = 60; P = 40), enquanto em Stackelberg a líder expande sua produção para 45 e a seguidora retrai-se para 22,5, elevando a oferta total para Q = 67,5 e reduzindo o preço para P = 32,5.',
          correct: true,
          whyWrong:
            'Alternativa correta — resolve com precisão as funções de reação em Cournot (30; 30) e a indução retroativa em Stackelberg (45; 22,5).',
          reasoning:
            'De Πᵢ = (90 − q₁ − q₂)qᵢ vem Rᵢ(qⱼ) = 45 − 0,5qⱼ ⇒ Cournot: q₁ = q₂ = 30, Q = 60, P = 40. Stackelberg: Π₁ = [90 − q₁ − (45 − 0,5q₁)]q₁ = (45 − 0,5q₁)q₁ ⇒ CPO: 45 − q₁ = 0 ⇒ q₁^S = 45, q₂^S = 22,5, Q^S = 67,5 e P^S = 32,5.',
          commentary:
            'Correta. Incorporando q₂ = 45 − 0,5q₁ no lucro da líder, obtém-se Π₁ = (45 − 0,5q₁)q₁, máximo em q₁^S = 45; a seguidora responde com q₂^S = 22,5. O produto da indústria sobe de 60 (Cournot) para 67,5 (Stackelberg), derrubando o preço de 40 para 32,5 e elevando o bem-estar do consumidor.',
        },
        {
          id: 't07-q07-c',
          letter: 'c',
          label:
            'A liderança de Stackelberg reduz a quantidade total ofertada no mercado em relação a Cournot, aproximando o preço do nível de monopólio.',
          correct: false,
          whyWrong:
            'A líder de Stackelberg compromete-se agressivamente com uma produção maior (45 > 30), e a retração da seguidora (de 30 para 22,5) é apenas parcial (inclinação −0,5), elevando Q total para 67,5 > 60.',
          reasoning:
            'Em jogos de quantidades com curvas de reação de inclinação em módulo menor que 1, a liderança sequencial é pró-competitiva em volume total frente a Cournot.',
          commentary:
            'Incorreta. A quantidade total em Stackelberg (67,5) supera a de Cournot (60), tornando o preço de mercado menor (32,5 < 40) e o excedente do consumidor maior.',
        },
        {
          id: 't07-q07-d',
          letter: 'd',
          label:
            'As funções de reação de Cournot são positivamente inclinadas, caracterizando as quantidades como complementos estratégicos.',
          correct: false,
          whyWrong:
            'Em Cournot com demanda linear padrão, R₁(q₂) = 45 − 0,5q₂ tem inclinação negativa (−0,5): quantidades são substitutos estratégicos.',
          reasoning:
            'Complementos estratégicos (curvas de reação positivamente inclinadas) ocorrem tipicamente na competição em preços com produtos diferenciados, não em Cournot.',
          commentary:
            'Incorreta. Em Cournot as curvas de reação são negativamente inclinadas (substitutos estratégicos): quanto mais a rival oferta, menor a demanda residual e menor a quantidade ótima própria.',
        },
        {
          id: 't07-q07-e',
          letter: 'e',
          label:
            'Em Stackelberg, a firma seguidora aufere lucro maior do que a firma líder por poder observar a jogada anterior sem incerteza.',
          correct: false,
          whyWrong:
            'Em jogos de substitutos estratégicos (quantidades), vigora vantagem do primeiro movimento (first-mover advantage): a líder lucra 1.012,5 e a seguidora apenas 506,25.',
          reasoning:
            'Em P^S = 32,5 (margem unitária 22,5): Π₁^S = 22,5 × 45 = 1.012,5 (maior que os 900 de Cournot), enquanto Π₂^S = 22,5 × 22,5 = 506,25.',
          commentary:
            'Incorreta. No modelo de quantidades de Stackelberg há clara vantagem do primeiro movimento: o compromisso crível da líder captura fatia maior de mercado e gera o dobro do lucro da seguidora.',
        },
      ],
      masterSolution:
        'Maximizando Π₂ = (100 − q₁ − q₂ − 10)q₂ = (90 − q₁ − q₂)q₂, obtém-se a função de reação q₂ = 45 − 0,5q₁ (e analogamente q₁ = 45 − 0,5q₂). Em Cournot (simultâneo), q₁^C = q₂^C = 30 ⇒ Q^C = 60, P^C = 40 e Πᵢ^C = 900. Em Stackelberg (sequencial), a líder maximiza Π₁ = [90 − q₁ − (45 − 0,5q₁)]q₁ = (45 − 0,5q₁)q₁ ⇒ q₁^S = 45, levando a seguidora a q₂^S = 22,5, com Q^S = 67,5 e P^S = 32,5.',
    },
    {
      id: 't07-q08',
      number: 8,
      topic: 'Paradoxo de Bertrand, Cartel e Jogos Repetidos',
      sourceLabel: 'CEBRASPE — ANAC / Especialista em Regulação',
      prompt:
        'A respeito da competição oligopolista via preços (modelo de Bertrand), da estabilidade de cartéis e das condições facilitadoras de colusão tácita analisadas por órgãos reguladores e de defesa da concorrência, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q08-a',
          letter: 'a',
          label:
            'No duopólio estático de Bertrand com produtos homogêneos, custos marginais constantes e idênticos e ausência de restrições de capacidade, o preço de equilíbrio situa-se exatamente na média entre o preço de monopólio e o custo marginal.',
          correct: false,
          whyWrong:
            'No Paradoxo de Bertrand, a guerra de cortes de preços empurra o único equilíbrio de Nash diretamente para P₁ = P₂ = CMg, com lucro econômico nulo.',
          reasoning:
            'Qualquer preço conjunto P > CMg incentiva cada firma a cobrar P − ε para conquistar 100% da demanda e quase dobrar seu lucro.',
          commentary:
            'Incorreta. Esse é precisamente o Paradoxo de Bertrand: bastam duas firmas idênticas competindo em preços sem restrição de capacidade em bem homogêneo para replicar integralmente o preço competitivo P = CMg.',
        },
        {
          id: 't07-q08-b',
          letter: 'b',
          label:
            'Um acordo de cartel em jogo estático de rodada única constitui um Equilíbrio de Nash estrito, dispensando mecanismos de monitoramento ou punição.',
          correct: false,
          whyWrong:
            'Em jogo de rodada única, o cartel sofre da lógica do Dilema dos Prisioneiros: desviar unilateralmente (cortando ligeiramente o preço ou excedendo a cota) é estratégia dominante frente à cooperação.',
          reasoning:
            'No ponto de monopólio compartilhado, P > CMg, logo cada cartelista individual aumenta seu lucro de curto prazo ao trair o acordo.',
          commentary:
            'Incorreta. O cartel em rodada única NÃO é equilíbrio de Nash: como há ganho unilateral imediato em trapacear, acordos colusivos são intrinsecamente instáveis sem repetição e ameaça crível de retaliação.',
        },
        {
          id: 't07-q08-c',
          letter: 'c',
          label:
            'A colusão tácita em jogos repetidos torna-se mais fácil de sustentar quanto maior for o número de empresas no setor, maior a assimetria de custos entre elas e menor o fator de desconto intertemporal (firmas mais impacientes).',
          correct: false,
          whyWrong:
            'Todos os três fatores apontados dificultam a colusão: muitas firmas, custos assimétricos e impaciência (baixo δ) aumentam o ganho do desvio relativo à punição futura.',
          reasoning:
            'Sustentar colusão via trigger strategies exige δ elevado (valorização dos lucros futuros), poucas firmas, simetria e alta transparência para detectar desvios rapidamente.',
          commentary:
            'Incorreta. Os sinais estão todos invertidos: a coordenação colusiva é facilitada por POUCAS firmas, homogeneidade/simetria de custos, transparência de preços e ALTO fator de desconto intertemporal (paciência).',
        },
        {
          id: 't07-q08-d',
          letter: 'd',
          label:
            'O Paradoxo de Bertrand estabelece que duas firmas simétricas sem restrição de capacidade e com bens homogêneos precificam ao custo marginal (P = CMg); entretanto, diferenciação de produtos, restrições de capacidade ou interação repetida com fator de desconto elevado permitem sustentar margens positivas.',
          correct: true,
          whyWrong:
            'Alternativa correta — enuncia com rigor as hipóteses do Paradoxo de Bertrand e os mecanismos clássicos que restauram markups positivos na organização industrial.',
          reasoning:
            'Diferenciação suaviza a descontinuidade da demanda, restrições de capacidade (Kreps-Scheinkman) impedem atender todo o mercado sozinho e jogos repetidos viabilizam punições críveis.',
          commentary:
            'Correta. Resume com perfeição tanto o resultado competitivo extremo de Bertrand estático (P = CMg) quanto as três resoluções canônicas do paradoxo: diferenciação, capacidade limitada e colusão tácita em superjogos.',
        },
        {
          id: 't07-q08-e',
          letter: 'e',
          label:
            'No modelo da demanda quebrada de Sweezy, as firmas alteram continuamente seus preços diante de qualquer oscilação mínima em seus custos marginais.',
          correct: false,
          whyWrong:
            'O modelo de Sweezy foi formulado justamente para explicar a RIGIDEZ de preços frente a choques moderados de custo marginal.',
          reasoning:
            'A quebra na curva de demanda produz um intervalo vertical descontínuo na Receita Marginal: enquanto o CMg oscilar dentro dessa lacuna, o preço e a quantidade ótimos permanecem inalterados.',
          commentary:
            'Incorreta. A demanda quebrada de Sweezy gera uma descontinuidade vertical na curva de RMg, explicando exatamente por que o preço oligopolista permanece rígido mesmo quando o CMg sofre pequenas variações.',
        },
      ],
      masterSolution:
        'Sob competição simultânea em preços com bens homogêneos, simetria de custos marginais e capacidade irrestrita, o único equilíbrio de Nash é P₁ = P₂ = CMg (Paradoxo de Bertrand). Margens positivas emergem quando há diferenciação de produto, limites de capacidade (Kreps-Scheinkman), assimetria de custos ou interação repetida infinitamente com fator de desconto δ suficientemente alto para dissuadir desvios unilaterais.',
    },
    {
      id: 't07-q09',
      number: 9,
      topic: 'Concentração de mercado: CR4, HHI e Guia H do CADE',
      sourceLabel: 'CEBRASPE — ANTAQ / Especialista em Regulação',
      prompt:
        'Em um mercado relevante de terminais portuários atuam cinco empresas com participações de mercado (market shares) de 30%, 25%, 20%, 15% e 10%. As empresas detentoras de 20% e 15% notificam ao CADE uma operação de fusão horizontal. Desconsiderando desvios imediatos de demanda na etapa de triagem estrutural do Guia H do CADE, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't07-q09-a',
          letter: 'a',
          label:
            'O HHI pré-operação é 2.250, a variação induzida pela fusão é ΔHHI = 600 e o HHI pós-operação atinge 2.850, enquadrando o mercado na faixa altamente concentrada (> 2.500) com variação superior a 200 pontos, o que suscita presunção de preocupação concorrencial.',
          correct: true,
          whyWrong:
            'Alternativa correta — calcula com exatidão HHI_pré = 2.250, ΔHHI = 2×20×15 = 600, HHI_pós = 2.850 e aplica os limiares oficiais do Guia H do CADE.',
          reasoning:
            'HHI_pré = 30² + 25² + 20² + 15² + 10² = 900 + 625 + 400 + 225 + 100 = 2.250. ΔHHI = 2·s₁·s₂ = 2 × 20 × 15 = 600. HHI_pós = 2.250 + 600 = 2.850 (> 2.500 e ΔHHI > 200).',
          commentary:
            'Correta. HHI_pré = 900 + 625 + 400 + 225 + 100 = 2.250; ΔHHI = 2 × 20 × 15 = 600; HHI_pós = 35² + 30² + 25² + 10² = 1.225 + 900 + 625 + 100 = 2.850. Pelo Guia H do CADE, HHI_pós > 2.500 com ΔHHI > 200 gera presunção relativa de aumento de poder de mercado.',
        },
        {
          id: 't07-q09-b',
          letter: 'b',
          label:
            'A variação do HHI provocada pela fusão é igual a 300 pontos (produto simples 20 × 15), resultando em HHI pós-operação de 2.550.',
          correct: false,
          whyWrong:
            'Esqueceu o fator multiplicativo 2 na expansão algébrica do binômio: (s₁ + s₂)² − (s₁² + s₂²) = 2·s₁·s₂ = 600, e não s₁·s₂ = 300.',
          reasoning:
            'A nova firma terá 35% (35² = 1.225), substituindo 20² + 15² = 400 + 225 = 625; a diferença é 1.225 − 625 = 600.',
          commentary:
            'Incorreta. Erro recorrente em provas: ΔHHI = 2 · s₁ · s₂ = 2 × 20 × 15 = 600 pontos (e não 20 × 15 = 300), levando o HHI pós-fusão a 2.850.',
        },
        {
          id: 't07-q09-c',
          letter: 'c',
          label:
            'O índice CR4 permanece inalterado em 90% antes e depois da operação, comprovando que a fusão não altera a concentração estrutural do setor.',
          correct: false,
          whyWrong:
            'Pré-fusão o CR4 era 30 + 25 + 20 + 15 = 90%, mas pós-fusão restam apenas 4 empresas no mercado (35%, 30%, 25% e 10%), elevando o CR4 para 100%.',
          reasoning:
            'Com a absorção de uma das 4 maiores, a 5ª firma (10%) passa a integrar o grupo das 4 sobreviventes, somando 100% do mercado.',
          commentary:
            'Incorreta. O CR4 sobe de 90% (30+25+20+15) para 100% (35+30+25+10), além de a nova líder passar a deter 35% do mercado relevante.',
        },
        {
          id: 't07-q09-d',
          letter: 'd',
          label:
            'Pelo Guia H do CADE, mercados com HHI entre 2.500 e 5.000 são classificados como não concentrados, ensejando aprovação sumária automática.',
          correct: false,
          whyWrong:
            'No Guia H do CADE (alinhado às Horizontal Merger Guidelines), mercados não concentrados são aqueles com HHI abaixo de 1.500 pontos; acima de 2.500 já são altamente concentrados.',
          reasoning:
            'As faixas oficiais são: < 1.500 (não concentrado), 1.500 a 2.500 (moderadamente concentrado) e > 2.500 (altamente concentrado).',
          commentary:
            'Incorreta. Qualquer mercado relevante com HHI acima de 2.500 pontos já é classificado pelo Guia H do CADE como altamente concentrado.',
        },
        {
          id: 't07-q09-e',
          letter: 'e',
          label:
            'O valor máximo teórico que o Índice de Herfindahl-Hirschman pode atingir em um monopólio puro (100% de market share) é igual a 1.000 pontos.',
          correct: false,
          whyWrong:
            'Expressando a participação em pontos percentuais (s = 100), o teto máximo do HHI no monopólio puro é 100² = 10.000 pontos (ou 1,0 se calculado em frações decimais).',
          reasoning:
            'Com uma única firma detendo s₁ = 100%, HHI = 100² = 10.000.',
          commentary:
            'Incorreta. Na escala percentual padrão utilizada pelo CADE e pelo DoJ/FTC, o HHI máximo em monopólio puro é 100² = 10.000 pontos.',
        },
      ],
      masterSolution:
        'Pré-fusão: HHI_pré = 30² + 25² + 20² + 15² + 10² = 900 + 625 + 400 + 225 + 100 = 2.250 pontos (mercado moderadamente concentrado, entre 1.500 e 2.500). Com a fusão das firmas de 20% e 15%, a variação é ΔHHI = 2 · s₁ · s₂ = 2 × 20 × 15 = 600 pontos, elevando o índice para HHI_pós = 2.850 pontos (> 2.500, mercado altamente concentrado) com ΔHHI = 600 > 200, o que estabelece presunção de nexo causal de preocupação concorrencial no Guia H do CADE.',
    },
  ],
};
