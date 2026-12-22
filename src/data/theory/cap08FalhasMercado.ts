import type { TheoryChapterData } from '../theoryTypes';

export const CAP08_FALHAS_MERCADO: TheoryChapterData = {
  slug: 'falhas-de-mercado-bem-estar',
  epigraph:
    '“Quando a mão invisível tropeça em bens não excludentes, efeitos externos não precificados, poder de monopólio ou informação oculta, a análise de bem-estar deixa de celebrar o equilíbrio espontâneo e passa a desenhar instituições, tributos pigouvianos e incentivos regulatórios.” — Síntese baseada em Vasconcellos, Mas-Colell & Stiglitz',
  keyTakeaways: [
    'A Eficiência Produtiva exige produzir sobre a Fronteira de Possibilidades ao menor custo unitário, enquanto a Eficiência Alocativa exige produzir a combinação de bens mais valorizada socialmente (P = CMg, ou TMS = TMT); uma alocação é Ótimo de Pareto quando ninguém pode melhorar sem piorar ao menos outro agente, critério mudo quanto à justiça distributiva.',
    'O 1º Teorema do Bem-Estar garante que todo equilíbrio competitivo sob mercados completos é Pareto-eficiente; o 2º Teorema mostra que, sob convexidade, qualquer alocação Pareto-eficiente pode ser alcançada pelo mercado após redistribuição não distorciva (lump-sum) das dotações iniciais.',
    'Os bens classificam-se pela matriz Rivalidade × Excludibilidade em privados puros (rivais e excludentes), públicos puros (não rivais e não excludentes, sujeitos ao carona), comuns (rivais e não excludentes, sujeitos à Tragédia dos Comuns) e de clube (não rivais e excludentes); já saúde, educação básica e vacinação são bens semipúblicos / meritórios (excludentes e parcialmente rivais, porém geradores de intensas externalidades positivas).',
    'Para bens públicos puros, a demanda social obtém-se pela soma vertical das disposições marginais a pagar individuais, resultando na Condição de Samuelson: ∑BMgᵢ(G*) = CMg(G*), equivalente a ∑TMSᵢ = TMT.',
    'Externalidades criam cunha entre custos/benefícios privados e sociais: o mercado superproduz bens com externalidade negativa e subproduz aqueles com externalidade positiva, corrigíveis por imposto ou subsídio de Pigou calibrado no ótimo social, cotas negociáveis (cap-and-trade) ou barganha privada sob o Teorema de Coase (direitos de propriedade definidos e custos de transação nulos).',
    'Na assimetria de informação, a Seleção Adversa é pré-contratual (tipo oculto, mercado de “limões” de Akerlof e espiral de morte em seguros), combatida por Sinalização da parte informada (Spence) e Triagem/Screening da parte desinformada (Rothschild-Stiglitz); o Risco Moral é pós-contratual (ação oculta), mitigado por franquias, coparticipação e contratos de incentivo.',
  ],
  sections: [
    {
      id: 'eficiencia-pareto-teoremas-bem-estar',
      code: '8.1',
      title: 'Eficiência Produtiva vs. Alocativa, Ótimo de Pareto e Teoremas do Bem-Estar',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'A Economia do Bem-Estar (*Welfare Economics*) estabelece os critérios normativos rigorosos pelos quais avaliamos o desempenho de mercados competitivos, estruturas concentradas e políticas regulatórias. O ponto de partida analítico reside na distinção entre duas dimensões complementares da eficiência econômica — frequentemente confundidas em provas de agências reguladoras — e no conceito paretiano de otimalidade.',
          ],
        },
        {
          kind: 'callout',
          tone: 'definition',
          title: 'Eficiência Produtiva, Eficiência Alocativa e Critério de Pareto',
          body: [
            'Eficiência Produtiva (ou Técnica): ocorre quando a economia opera sobre sua Fronteira de Possibilidades de Produção (sem ociosidade nem desperdício técnico), igualando as Taxas Marginais de Substituição Técnica (TMST) entre fatores em todos os setores e produzindo qualquer volume dado ao menor custo possível (no longo prazo competitivo, P = CMeLP_min).',
            'Eficiência Alocativa: exige, além da eficiência produtiva, que o mix de bens produzidos corresponda exatamente às preferências da sociedade, de modo que o benefício marginal social da última unidade consumida iguale seu custo marginal social de produção (P = CMg, ou TMS_consumidores = TMT_produção). Eficiência alocativa pressupõe eficiência produtiva, mas uma economia pode ser produtivamente eficiente fabricando em escala ótima bens que ninguém deseja (ineficiência alocativa).',
            'Melhoria de Pareto vs. Ótimo (Eficiência) de Pareto: uma mudança é uma Melhoria de Pareto se aumenta o bem-estar de pelo menos um indivíduo sem reduzir o de nenhum outro. Uma alocação atinge o Ótimo de Pareto quando se esgotam todas as melhorias paretianas possíveis — isto é, torna-se impossível melhorar a situação de alguém sem piorar a de outrem.',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'É fundamental notar que o critério de Pareto é estritamente um critério de não desperdício, completamente agnóstico em relação à equidade distributiva: uma sociedade em que um único indivíduo concentre 100% da renda nacional e os demais nada possuam encontra-se em Ótimo de Pareto desde que retirar recursos do rico reduza sua utilidade. A ponte analítica entre o mecanismo descentralizado de preços e a eficiência de Pareto é formalizada pelos dois Teoremas Fundamentais da Economia do Bem-Estar (Arrow-Debreu):',
          ],
        },
        {
          kind: 'callout',
          tone: 'axiom',
          title: '1º e 2º Teoremas Fundamentais da Economia do Bem-Estar',
          body: [
            '1º Teorema do Bem-Estar: Se todos os agentes forem tomadores de preços, as preferências forem localmente não saciadas e existirem mercados completos com informação simétrica (ausência de bens públicos, externalidades e poder de mercado), então todo Equilíbrio Competitivo Walrasiano é Pareto-eficiente. Trata-se da demonstração matemática precisa da “mão invisível” de Adam Smith.',
            '2º Teorema do Bem-Estar: Se, adicionalmente, as preferências dos consumidores e os conjuntos tecnológicos das firmas forem convexos (ausência de economias crescentes de escala / não convexidades), então QUALQUER alocação Pareto-eficiente desejada pela coletividade pode ser alcançada como um equilíbrio competitivo de mercado, bastando realizar previamente uma redistribuição adequada das dotações iniciais mediante impostos e transferências lump-sum (montantes fixos que não dependem das escolhas comportamentais dos agentes).',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Na prática das finanças públicas e da regulação, o 2º Teorema enfrenta um limite informacional severo: o Estado não observa diretamente a capacidade produtiva inata nem as dotações privadas de cada cidadão para calibrar tributos lump-sum personalizados, precisando recorrer a impostos sobre renda, consumo e patrimônio que alteram preços relativos e geram peso morto (mundo de Second-Best de Lipsey e Lancaster, instaurando o trade-off entre eficiência e equidade).',
            'Ademais, sempre que alguma das hipóteses do 1º Teorema é violada, configura-se uma Falha de Mercado — situação em que o livre funcionamento dos preços privados falha em atingir o Ótimo de Pareto. A primeira falha clássica, estudada no Capítulo 7, é o Poder de Mercado (monopólio, oligopólio, monopsônio): ao fixar P > CMg, a firma impede a realização de trocas mutuamente vantajosas cujo valor social (medido pela disposição marginal a pagar P) supera o custo marginal de oportunidade dos recursos (CMg), violando a igualdade TMS = TMT e criando perda irrecuperável de peso morto. As três demais famílias clássicas de falhas alocativas — bens públicos, externalidades e assimetria de informação — são examinadas a seguir.',
          ],
        },
      ],
    },
    {
      id: 'bens-publicos-semipublicos-comuns-clube',
      code: '8.2',
      title: 'Bens Públicos, Semipúblicos (Meritórios), Recursos Comuns e Condição de Samuelson',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Para o sistema de preços privado funcionar eficientemente, o comprador precisa apropriar-se individualmente dos benefícios da mercadoria adquirida e o vendedor precisa conseguir barrar quem se recusa a pagar. Na teoria microeconômica (Samuelson, Musgrave e Ostrom), a natureza alocativa de qualquer bem ou serviço é determinada pelo cruzamento de dois atributos técnicos independentes de quem o produz (Estado ou setor privado):',
            '(i) Rivalidade no Consumo: um bem é rival quando o consumo de uma unidade física por um indivíduo reduz ou impede o consumo dessa mesma unidade por outro indivíduo (custo marginal social de atender um usuário adicional é estritamente positivo, CMg_usuário > 0, como um prato de comida ou um assento ocupado). Um bem é não rival quando o consumo adicional por novos indivíduos não subtrai nada da disponibilidade ou utilidade usufruída pelos demais (CMg_usuário = 0, como o sinal aberto de rádio, a defesa territorial ou um teorema matemático).',
            '(ii) Excludibilidade: um bem é excludente quando é técnica, jurídica e economicamente viável impedir o acesso de indivíduos que não paguem por ele (catracas, criptografia de assinatura, cercamento, registro de propriedade). É não excludente quando é impossível — ou proibitivamente custoso — restringir a fruição apenas aos pagantes.',
          ],
        },
        {
          kind: 'diagram',
          diagramId: 'goods-rivalry-excludability-matrix',
          title: 'Figura 8.1 — Matriz Rivalidade no Consumo × Excludibilidade e Taxonomia Econômica dos Bens',
          caption:
            'O cruzamento entre rivalidade e excludibilidade define quatro categorias puras — Bens Privados, Bens de Clube, Recursos Comuns e Bens Públicos Puros — às quais se somam, na fronteira intermediária da política pública, os Bens Semipúblicos (Meritórios) geradores de fortes externalidades positivas.',
        },
        {
          kind: 'table',
          caption: 'Quadro 8.1 — Classificação Econômica dos Bens, Falha Associada e Exemplos Regulatórios',
          headers: [
            'Categoria do Bem',
            'Rivalidade no Consumo',
            'Excludibilidade',
            'Dinâmica de Mercado / Falha Típica',
            'Exemplos Clássicos de Prova',
          ],
          rows: [
            [
              'Bens Privados Puros',
              'Rival',
              'Excludente',
              'Alocação eficiente pelo mercado competitivo (soma horizontal das demandas: P = CMg).',
              'Alimentos, vestuário, automóveis, combustível.',
            ],
            [
              'Bens Públicos Puros',
              'Não rival (CMg de novo usuário = 0)',
              'Não excludente',
              'Problema do Carona (free-rider): subprovisão severa ou oferta privada nula; exige financiamento compulsório.',
              'Defesa nacional, iluminação pública aberta, farol marítimo, segurança jurídica.',
            ],
            [
              'Recursos Comuns (Common-Pool)',
              'Rival',
              'Não excludente',
              'Tragédia dos Comuns (Hardin): sobre-exploração predatória e exaustão do estoque.',
              'Cardumes em alto-mar, aquíferos abertos, florestas não demarcadas, vias urbanas congestionadas gratuitas.',
            ],
            [
              'Bens de Clube (Monopólios Excludentes)',
              'Não rival (até o ponto de congestão)',
              'Excludente',
              'Subconsumo ineficiente: cobrar P > 0 exclui usuários cujo custo marginal de atendimento é zero.',
              'TV por assinatura / streaming, rodovia pedagiada livre de congestionamento, software proprietário.',
            ],
            [
              'Bens Semipúblicos / Meritórios (Quase-Públicos)',
              'Parcialmente rival (sujeito à lotação)',
              'Tecnicamente excludente',
              'Intensas externalidades positivas + interesse público/miopia: o mercado privado subprovê frente ao ótimo social.',
              'Educação básica, saúde pública hospitalar/ambulatorial e campanhas de vacinação.',
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam-trap',
          title: 'Armadilha Recorrente (CEBRASPE / FGV): Saúde e Educação Pública NÃO São Bens Públicos Puros!',
          body: [
            'Bancas examinadoras adoram afirmar que “educação básica e atendimento médico na rede pública são exemplos clássicos de bens públicos puros por serem prestados gratuitamente pelo Estado”. A afirmação é FALSA sob a ótica microeconômica!',
            'Um leito de UTI ocupado ou uma vaga em sala de aula preenchida reduz a disponibilidade para outro paciente ou aluno (há rivalidade a partir da capacidade), e é perfeitamente possível controlar o acesso por matrícula ou cadastro (são excludentes). Saúde, educação básica e vacinação classificam-se como BENS SEMIPÚBLICOS (ou quase-públicos) e BENS MERITÓRIOS (Musgrave): o Estado os provê gratuitamente, subsidia ou torna obrigatórios não por impossibilidade técnica de exclusão, mas pelas gigantescas externalidades positivas que irradiam sobre toda a coletividade (imunidade de rebanho, produtividade agregada, cidadania) e por razões distributivas.',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Nos Bens Públicos Puros, a não excludibilidade desencadeia o Problema do Carona (*free-rider*): como nenhum indivíduo pode ser impedido de usufruir da defesa nacional ou da iluminação de uma avenida uma vez instalada, a estratégia individualmente racional no mercado voluntário é subdeclarar a própria disposição a pagar e esperar que os vizinhos arquem com a conta. Quando todos raciocinam assim, a arrecadação voluntária colapsa e o bem público não é ofertado (ou fica drasticamente aquém do nível eficiente), justificando a provisão estatal financiada por tributos compulsórios. Analogamente, nos Recursos Comuns (rivais mas não excludentes), ocorre a Tragédia dos Comuns (Garrett Hardin, 1968): cada pescador captura peixes enquanto seu retorno privado supera seu custo privado de barco, ignorando o custo de depleção imposto aos demais pescadores, o que exaure o recurso caso não se instituam cotas individuais transferíveis, licenças, tributação ou governança comunitária (Elinor Ostrom).',
            'A condição matemática de provisão ótima de um bem público puro foi demonstrada por Paul Samuelson (1954) e contrasta diretamente com a agregação de bens privados. Em um bem privado (ex.: maçãs), a quantidade total produzida divide-se entre os consumidores (Q = q₁ + q₂ + … + qₙ), de sorte que a curva de demanda de mercado obtém-se pela soma horizontal das demandas individuais a cada preço, e a eficiência requer BMg₁ = BMg₂ = … = P = CMg. Em um bem público puro (ex.: número G de radares de defesa aérea), todos os n cidadãos consomem simultaneamente a mesmíssima quantidade física G (G = G₁ = G₂ = … = Gₙ), mas cada um atribui a ela uma valoração marginal diferente. Logo, o benefício marginal social de acrescentar uma unidade do bem público é obtido pela SOMA VERTICAL das curvas de demanda (disposições marginais a pagar) de todos os membros da sociedade:',
          ],
        },
        {
          kind: 'formula',
          label: 'Soma Vertical das Demandas e Condição de Samuelson para Bens Públicos Puros',
          expression:
            '∑ᵢ₌₁ⁿ BMgᵢ(G*) = CMg(G*)     ⇔     ∑ᵢ₌₁ⁿ TMSᵢ^(G,X) = TMT^(G,X)',
          legend: [
            {
              symbol: 'G*',
              meaning: 'Quantidade socialmente ótima do bem público puro consumida simultaneamente por todos os n indivíduos',
            },
            {
              symbol: 'BMgᵢ(G)',
              meaning: 'Benefício marginal (disposição marginal a pagar) do indivíduo i pela unidade adicional de G',
            },
            {
              symbol: 'TMSᵢ^(G,X)',
              meaning: 'Taxa Marginal de Substituição do indivíduo i entre o bem público G e o bem privado numerário X',
            },
            {
              symbol: 'TMT^(G,X)',
              meaning: 'Taxa Marginal de Transformação na produção (custo marginal do bem público em unidades do bem privado: CMg_G / CMg_X)',
            },
          ],
          derivationSteps: [
            '1. Bem Privado (soma horizontal): Q = ∑ qᵢ(P) e, no ótimo, TMS₁ = TMS₂ = … = TMSₙ = TMT.',
            '2. Bem Público Puro (soma vertical): G₁ = G₂ = … = G e, no ótimo, TMS₁ + TMS₂ + … + TMSₙ = TMT.',
            '3. Equilíbrio de Lindahl: caso fosse possível cobrar de cada cidadão um “preço-imposto personalizado” pᵢ^L exatamente igual ao seu benefício marginal no ótimo, pᵢ^L = BMgᵢ(G*), todos votariam unanimemente por G* e ∑ pᵢ^L = CMg(G*); porém, o esquema de Lindahl falha na prática porque os agentes têm incentivo estratégico a mentir que BMgᵢ = 0 para agir como caronas.',
          ],
        },
      ],
    },
    {
      id: 'externalidades-pigou-coase',
      code: '8.3',
      title: 'Externalidades na Produção e no Consumo: Imposto de Pigou, Cotas e Teorema de Coase',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'Uma externalidade (ou efeito externo) configura-se sempre que a ação de produção ou consumo de um agente afeta diretamente o bem-estar (função utilidade) ou a estrutura tecnológica (função custo) de terceiros, sem que esse impacto seja compensado ou precificado em uma transação de mercado. É essencial distinguir essas externalidades tecnológicas (reais) — que efetivamente geram ineficiência de Pareto — das chamadas externalidades pecuniárias, que operam exclusivamente por meio da alteração de preços relativos em mercados competitivos (por exemplo, a chegada de novas famílias que eleva o aluguel de equilíbrio de um bairro ou uma inovação que barateia o produto e reduz a receita de concorrentes obsoletos): externalidades puramente pecuniárias refletem apenas realocações eficientes de escassez e transferências distributivas, NÃO constituindo falha de mercado!',
            'As externalidades reais desdobram-se em quatro casos simétricos, conforme sua origem (produção ou consumo) e seu sinal (negativa ou positiva). Na Externalidade Negativa na Produção (indústria química que despeja efluentes no rio utilizado por pescadores e empresas de saneamento a jusante), o Custo Marginal Social supera o Custo Marginal Privado pelo valor do Dano Marginal Externo (CMg_social = CMg_priv + CMg_ext > CMg_priv), levando o equilíbrio privado desregulado (BMg = CMg_priv) a produzir em excesso frente ao ótimo social (Q_mercado > Q*). Na Externalidade Negativa no Consumo (tabagismo em recinto fechado, uso de automóvel individual em horário de pico gerando congestionamento e poluição), o Benefício Marginal Social é inferior ao privado (BMg_social = BMg_priv − CMg_ext), gerando igualmente sobreconsumo (Q_mercado > Q*).',
            'Em sentido inverso, na Externalidade Positiva na Produção (investimento em P&D com transbordamento tecnológico — spillovers — ou criação de abelhas ao lado de um pomar) tem-se CMg_social = CMg_priv − BMg_ext < CMg_priv; e na Externalidade Positiva no Consumo (vacinação contra doenças transmissíveis, educação básica, restauração de fachadas históricas) tem-se BMg_social = BMg_priv + BMg_ext > BMg_priv. Em ambos os casos positivos, o agente privado apropria-se apenas de uma fração dos benefícios gerados à sociedade e, por isso, o mercado livre entrega subprodução / subconsumo (Q_mercado < Q*).',
          ],
        },
        {
          kind: 'diagram',
          diagramId: 'pigouvian-tax-externality',
          title: 'Figura 8.2 — Externalidade Negativa na Produção, Peso Morto Ambiental e Imposto de Pigou',
          caption:
            'Sem regulação, o mercado iguala demanda e CMg_priv em Q_mercado > Q*, gerando um triângulo de peso morto cujas unidades custam à sociedade (CMg_social) mais do que valem aos consumidores. O Imposto de Pigou t* = CMg_ext(Q*) desloca o custo privado exatamente até coincidir com o CMg_social no ponto eficiente Q*.',
        },
        {
          kind: 'formula',
          label: 'Condições de Ótimo Social e Calibragem Exata do Tributo / Subsídio de Pigou',
          expression:
            'CMg_social(Q) = CMg_priv(Q) + CMg_ext(Q)     ⇒     t* = CMg_ext(Q*)     e     s* = BMg_ext(Q*)',
          legend: [
            {
              symbol: 'CMg_ext(Q*)',
              meaning: 'Dano marginal externo avaliado EXATAMENTE na quantidade socialmente ótima Q* (e não na quantidade privada inicial!)',
            },
            {
              symbol: 't*',
              meaning: 'Alíquota específica ótima do Imposto de Pigou por unidade produzida/emitida para internalizar a externalidade negativa',
            },
            {
              symbol: 's*',
              meaning: 'Subsídio pigouviano unitário ótimo concedido a atividades com benefício marginal externo BMg_ext(Q*)',
            },
          ],
          derivationSteps: [
            '1. No laissez-faire (t = 0), as firmas produzem Q_priv onde P(Q_priv) = CMg_priv(Q_priv). Para todas as unidades entre Q* e Q_priv, CMg_social(Q) > P(Q), acumulando peso morto.',
            '2. Ao impor um tributo específico t* = CMg_ext(Q*), a firma passa a minimizar custos diante de CMg_priv(Q) + t* = P(Q), cuja solução coincide exatamente com P(Q*) = CMg_priv(Q*) + CMg_ext(Q*) = CMg_social(Q*).',
            '3. Diferentemente dos impostos arrecadatórios tradicionais sobre mercados eficientes (que criam peso morto), o Imposto de Pigou ELIMINA peso morto ao corrigir uma distorção prévia, além de gerar receita fiscal que pode substituir tributos distorcivos sobre o trabalho ou a renda (hipótese do Duplo Dividendo).',
          ],
        },
        {
          kind: 'prose',
          paragraphs: [
            'Na política regulatória ambiental e energética, além do imposto pigouviano (instrumento via preço) e das normas rígidas de Comando e Controle (limites tecnológicos uniformes ou tetos intransferíveis por fábrica, geralmente ineficientes em custos quando as firmas têm tecnologias distintas), destacam-se os mercados de Licenças ou Cotas de Emissão Transferíveis (*Cap-and-Trade*). Nesse sistema, o regulador fixa o teto físico agregado eficiente de emissões (Q*) e distribui ou leiloa permissões negociáveis: firmas com baixo custo marginal de abatimento reduzem mais a poluição e vendem suas licenças excedentes a firmas com alto custo de despoluição, até que o custo marginal de abatimento se iguale ao preço da licença em todas as empresas — atingindo a meta ambiental ao menor custo total possível para a economia (custo-efetividade). Sob certeza completa, o imposto de Pigou t* e um sistema cap-and-trade com cota Q* são estritamente equivalentes; sob incerteza quanto aos custos de abatimento (Teorema de Weitzman, 1974), cotas de quantidade são preferíveis quando a curva de dano ambiental é muito íngreme (risco de limiares catastróficos), ao passo que o imposto (preço) é superior quando a curva de custo marginal de abatimento é mais inclinada que a do dano marginal.',
            'Por outro lado, Ronald Coase demonstrou em seu célebre artigo *The Problem of Social Cost* (1960) que nem toda externalidade exige intervenção tributária estatal. Segundo o Teorema de Coase, se os direitos de propriedade sobre o recurso disputado estiverem claramente definidos e garantidos pela justiça, e se os custos de transação (custos de busca, barganha, redação contratual e monitoramento) forem nulos — com informação simétrica entre as partes —, a negociação privada voluntária conduzirá automaticamente ao resultado eficiente de Pareto (Q*), independentemente de qual parte receba inicialmente o direito de propriedade! Caso a fábrica detenha o direito de poluir, os pescadores pagarão a ela para reduzir emissões enquanto o dano evitado superar o lucro perdido pela fábrica; caso os pescadores detenham o direito à água limpa, a fábrica os indenizará apenas pelas unidades cujo lucro marginal superar o dano pesqueiro, convergindo em ambos os cenários para o mesmo Q* (na ausência de efeitos-renda sobre a disposição marginal a pagar). Note-se, porém, que a atribuição inicial dos direitos altera profundamente a distribuição de riqueza entre poluidor e vítima. Na realidade regulatória, quando uma externalidade envolve milhares de agentes difusos (poluição atmosférica metropolitana, mudanças climáticas), os custos de transação, o comportamento carona e o problema de retenção oportunista (*hold-out*) tornam a solução coasiana inviável, devolvendo protagonismo à regulação pública.',
          ],
        },
      ],
    },
    {
      id: 'informacao-assimetrica-selecao-risco-moral',
      code: '8.4',
      title: 'Informação Assimétrica: Seleção Adversa, Risco Moral, Sinalização e Screening',
      blocks: [
        {
          kind: 'prose',
          paragraphs: [
            'A quarta grande falha alocativa rompe a hipótese de transparência perfeita: há Assimetria de Informação quando uma das partes de uma relação econômica (tipicamente o Agente) detém informação privada relevante — sobre características intrínsecas do bem/risco ou sobre suas próprias ações — que a outra parte (o Principal) não consegue observar nem verificar sem custo perante um tribunal. A teoria dos contratos e da regulação divide os problemas informacionais conforme o momento em que a assimetria se manifesta em relação à assinatura do contrato.',
            'A Seleção Adversa é um fenômeno PRÉ-CONTRATUAL de informação oculta (ou tipo oculto — *hidden information / hidden type*): antes da transação, uma das partes já conhece um atributo imutável de qualidade ou risco que a contraparte ignora. Na formulação seminal de George Akerlof (1970), *The Market for “Lemons”*, vendedores de automóveis usados sabem se seu carro é excelente (“pêssego”, valendo R$ 60 mil) ou defeituoso (“limão”, valendo R$ 30 mil), mas compradores só enxergam a média esperada e aceitam pagar no máximo R$ 45 mil. A esse preço médio, os proprietários de carros bons recusam-se a vender e retiram-se do mercado; restam apenas os “limões”, deteriorando a percepção dos compradores e destruindo todas as trocas mutuamente benéficas de bens de alta qualidade. O mesmo mecanismo produz a “espiral de morte” nos mercados de seguros e planos de saúde suplementar (quando o prêmio médio afasta indivíduos jovens e saudáveis, concentrando a carteira em clientes de alta sinistralidade, o que força novos reajustes até inviabilizar o plano) e o racionamento de crédito bancário (Stiglitz & Weiss, 1981: elevar excessivamente a taxa de juros expulsa mutuários prudentes e atrai apenas projetos especulativos de alto risco de inadimplência).',
            'O Risco Moral (*Moral Hazard*), por sua vez, é um fenômeno PÓS-CONTRATUAL: no momento da contratação as partes podiam até dispor da mesma informação probabilística, mas, uma vez firmado o contrato e transferido o risco, o agente altera oportunisticamente seu comportamento porque o principal não observa perfeitamente seu esforço (ação oculta — *hidden action*) ou não verifica as contingências reais que justificam uma decisão (informação oculta pós-contratual). Exemplos clássicos incluem o motorista com seguro total sem franquia que passa a estacionar em locais perigosos, o paciente e o hospital remunerado por procedimento (*fee-for-service*) que solicitam exames desnecessários, o executivo que consome regalias corporativas às custas dos acionistas e a concessionária regulada pelo regime de custo do serviço (taxa interna de retorno garantida) que perde o incentivo de cortar desperdícios operacionais.',
            'Tanto mercados privados quanto agências reguladoras desenvolveram mecanismos institucionais sofisticados para contornar a seleção adversa e o risco moral:',
          ],
        },
        {
          kind: 'callout',
          tone: 'example',
          title: 'Sinalização (Spence), Triagem/Screening (Rothschild-Stiglitz) e Incentivos na Regulação',
          body: [
            '1. Sinalização (Signaling — Michael Spence, 1973): iniciativa tomada pela PARTE INFORMADA antes do contrato para revelar crivelmente sua alta qualidade. Para funcionar (equilíbrio separador), o sinal precisa atender à condição de cruzamento único (single-crossing): ser significativamente mais custoso de imitar pelo tipo ruim do que pelo tipo bom — exemplos: garantias estendidas de fábrica (baratas para produtos duráveis, ruinosas para “limões”), diplomas exigentes no mercado de trabalho e certificações técnicas auditadas.',
            '2. Triagem ou Autosseleção (Screening — Rothschild & Stiglitz, 1976): iniciativa tomada pela PARTE DESINFORMADA antes do contrato ao ofertar um MENU de contratos compatível em incentivos, levando cada tipo a revelar sua informação privada pela própria escolha — exemplo: seguradora que oferece simultaneamente o Contrato A (prêmio alto + cobertura integral sem franquia, preferido pelo alto risco) e o Contrato B (prêmio muito mais barato + franquia elevada, preferido pelo bom motorista que sabe que raramente baterá).',
            '3. Mitigação do Risco Moral (Desenho de Incentivos Pós-Contratuais): inclusão de franquias obrigatórias, coparticipação financeira (co-insurance), bônus por ausência de sinistro, remuneração variável atrelada a metas auditáveis (stock options / SLA de qualidade) e, na regulação tarifária de infraestrutura (ANEEL, ANATEL, ANTT), substituição da regulação pelo custo do serviço por regimes de teto de preços (Price-Cap = RPI − X), nos quais a concessionária retém entre revisões os ganhos de produtividade que conquistar.',
          ],
        },
      ],
    },
  ],
  questions: [
    {
      id: 't08-q01',
      number: 1,
      topic: 'Eficiência produtiva, eficiência alocativa e Ótimo de Pareto',
      sourceLabel: 'CEBRASPE — ANATEL / Especialista em Regulação',
      prompt:
        'A respeito dos conceitos de eficiência produtiva, eficiência alocativa e otimalidade de Pareto na Economia do Bem-Estar, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't08-q01-a',
          letter: 'a',
          label:
            'Toda alocação que atinge o Ótimo de Pareto assegura simultaneamente uma distribuição igualitária da renda entre os cidadãos.',
          correct: false,
          whyWrong:
            'O critério de Pareto avalia apenas a ausência de desperdício (impossibilidade de ganhos mútuos), sendo compatível com extrema desigualdade distributiva.',
          reasoning:
            'Tirar R$ 1,00 de um bilionário para dar a um indigente piora o bilionário, logo a situação extrema original já podia ser Pareto-eficiente.',
          commentary:
            'Incorreta. Eficiência de Pareto não guarda relação necessária com equidade ou justiça social: alocações altamente concentradas podem ser perfeitamente eficientes no sentido de Pareto.',
        },
        {
          id: 't08-q01-b',
          letter: 'b',
          label:
            'A eficiência alocativa exige que o preço reflita o custo marginal social (TMS = TMT) e pressupõe a eficiência produtiva, ao passo que uma economia pode operar com plena eficiência produtiva sobre a fronteira de possibilidades e ainda assim ser alocativamente ineficiente.',
          correct: true,
          whyWrong:
            'Alternativa correta — distingue com precisão a eficiência técnica sobre a CPP da escolha do ponto ótimo alinhado às preferências sociais (P = CMg).',
          reasoning:
            'Todos os infinitos pontos sobre a CPP são produtivamente eficientes, mas apenas aquele em que TMS = TMT (benefício marginal = custo marginal) atinge eficiência alocativa.',
          commentary:
            'Correta. Estar sobre a Fronteira de Possibilidades de Produção garante eficiência produtiva, mas se a composição de bens divergir das preferências dos consumidores (P ≠ CMg, como sob monopólio), haverá ineficiência alocativa.',
        },
        {
          id: 't08-q01-c',
          letter: 'c',
          label:
            'Um monopolista não discriminador que minimiza rigorosamente seus custos internos de produção alcança automaticamente a eficiência alocativa no mercado de seu produto.',
          correct: false,
          whyWrong:
            'Mesmo minimizando custos internos (ausência de ineficiência-X), o monopolista de preço único fixa P > CMg e restringe Q_m < Q_c, violando a eficiência alocativa.',
          reasoning:
            'A eficiência alocativa exige P = CMg na margem; o markup monopolista cria peso morto.',
          commentary:
            'Incorreta. Minimizar custos para a quantidade Q_m escolhida evita apenas a ineficiência produtiva interna, mas a cunha P > CMg mantém intacto o peso morto (ineficiência alocativa).',
        },
        {
          id: 't08-q01-d',
          letter: 'd',
          label:
            'Uma política regulatória que eleva o excedente dos consumidores em R$ 500 milhões às custas de uma redução de R$ 100 milhões no lucro da concessionária configura uma Melhoria de Pareto estrita.',
          correct: false,
          whyWrong:
            'Como uma das partes (a concessionária) sofreu perda líquida sem compensação efetiva, não se trata de Melhoria de Pareto estrita, mas sim de melhoria potencial de Kaldor-Hicks.',
          reasoning:
            'Melhoria de Pareto exige que NENHUM agente piore; quando os ganhos superam as perdas mas há perdedores não indenizados, aplica-se o critério de compensação potencial de Kaldor-Hicks.',
          commentary:
            'Incorreta. Na Melhoria de Pareto ninguém pode perder. Quando o ganho agregado supera a perda (+500 vs. −100) sem compensação efetiva ao perdedor, tem-se uma melhoria potencial pelo critério de Kaldor-Hicks, não de Pareto.',
        },
        {
          id: 't08-q01-e',
          letter: 'e',
          label:
            'A eficiência produtiva verifica-se exclusivamente em economias centralmente planificadas, enquanto a eficiência alocativa é exclusiva de mercados desregulados.',
          correct: false,
          whyWrong:
            'Ambos os conceitos são critérios normativos universais aplicáveis a qualquer arranjo institucional, e mercados competitivos completos atingem simultaneamente ambos.',
          reasoning:
            'No equilíbrio competitivo de longo prazo (P = CMgLP = CMeLP_min) coexistem eficiência produtiva e eficiência alocativa.',
          commentary:
            'Incorreta. Concorrência perfeita sem falhas de mercado alcança no longo prazo tanto a eficiência produtiva (CMe_min) quanto a alocativa (P = CMg).',
        },
      ],
      masterSolution:
        'A eficiência produtiva requer operar sobre a Fronteira de Possibilidades de Produção (igualando TMST entre setores e minimizando custos unitários), enquanto a eficiência alocativa exige escolher sobre essa fronteira a cesta exata em que o benefício marginal social iguala o custo marginal social (P = CMg, ou TMS = TMT). Logo, eficiência alocativa implica eficiência produtiva, mas a recíproca não é verdadeira.',
    },
    {
      id: 't08-q02',
      number: 2,
      topic: '1º e 2º Teoremas Fundamentais da Economia do Bem-Estar',
      sourceLabel: 'FGV — STN / Auditor Federal de Finanças e Controle',
      prompt:
        'Os dois Teoremas Fundamentais da Economia do Bem-Estar delimitam teoricamente a divisão de papéis entre o mecanismo competitivo de preços e a política redistributiva do Estado. Sobre suas hipóteses e implicações para políticas públicas, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't08-q02-a',
          letter: 'a',
          label:
            'O 1º Teorema do Bem-Estar garante que o equilíbrio de mercado é Pareto-eficiente mesmo na presença de externalidades difusas e bens públicos puros, desde que não haja controle estatal de preços.',
          correct: false,
          whyWrong:
            'O 1º Teorema exige explicitamente mercados completos e ausência de externalidades, bens públicos, assimetria informacional e poder de mercado.',
          reasoning:
            'Com externalidades ou bens públicos, preços privados deixam de refletir todos os custos e benefícios marginais sociais, invalidando o 1º Teorema.',
          commentary:
            'Incorreta. Externalidades e bens públicos representam mercados incompletos que violam diretamente as hipóteses do 1º Teorema do Bem-Estar, gerando falhas de mercado.',
        },
        {
          id: 't08-q02-b',
          letter: 'b',
          label:
            'O 2º Teorema do Bem-Estar demonstra que qualquer alocação Pareto-eficiente pode ser implementada via impostos seletivos ad valorem sobre bens de luxo sem nenhuma perda de eficiência e sem exigir convexidade.',
          correct: false,
          whyWrong:
            'Impostos ad valorem sobre mercadorias alteram preços relativos (criando peso morto), e o 2º Teorema exige tanto transferências lump-sum quanto convexidade de preferências e tecnologias.',
          reasoning:
            'Sem convexidade (ex.: monopólio natural com rendimentos crescentes de escala), o hiperplano de preços competitivos P = CMg pode gerar prejuízo à firma e não sustentar a alocação ótima.',
          commentary:
            'Incorreta. Duplo erro: o 2º Teorema requer convexidade das preferências e conjuntos produtivos e exige redistribuição via transferências lump-sum (não distorcivas), não impostos sobre vendas.',
        },
        {
          id: 't08-q02-c',
          letter: 'c',
          label:
            'A hipótese de não saciedade local das preferências é irrelevante para o 1º Teorema, bastando que os consumidores sejam avessos ao risco.',
          correct: false,
          whyWrong:
            'A não saciedade local (Lei de Walras) é hipótese indispensável do 1º Teorema para impedir equilíbrios triviais com desperdício de recursos na fronteira orçamentária.',
          reasoning:
            'Se consumidores fossem localmente saciados, poderiam deixar renda sem gastar e permitir que alocações ineficientes fossem equilíbrio de mercado.',
          commentary:
            'Incorreta. Na prova formal de Arrow-Debreu do 1º Teorema, a não saciedade local das preferências é a condição central que garante que toda a renda orçamentária seja esgotada na fronteira.',
        },
        {
          id: 't08-q02-d',
          letter: 'd',
          label:
            'Sob preferências e tecnologias convexas e mercados completos, o 2º Teorema assegura que qualquer alocação Pareto-eficiente pode ser sustentada como equilíbrio competitivo após transferências lump-sum de dotações; contudo, na prática, a inobservabilidade dos tipos individuais obriga o Estado a usar tributos distorcivos, gerando o trade-off entre eficiência e equidade.',
          correct: true,
          whyWrong:
            'Alternativa correta — enuncia rigorosamente as condições matemáticas do 2º Teorema e a razão informacional de seu limite prático nas finanças públicas.',
          reasoning:
            'Teoricamente, transferências lump-sum separam eficiência de equidade sob convexidade; no mundo real com informação privada sobre habilidades (Mirrlees), tributos dependem da renda/consumo observados e geram peso morto.',
          commentary:
            'Correta. Captura tanto o enunciado formal do 2º Teorema (convexidade + redistribuição lump-sum + mercado livre) quanto a limitação prática de Second-Best que explica por que políticas redistributivas reais envolvem custo de eficiência.',
        },
        {
          id: 't08-q02-e',
          letter: 'e',
          label:
            'Em setores com fortes economias crescentes de escala em toda a faixa relevante (não convexidade tecnológica), o 2º Teorema garante que a tarifação a custo marginal sustenta o equilíbrio competitivo sem necessidade de subsídio.',
          correct: false,
          whyWrong:
            'Economias globais de escala constituem não convexidade do conjunto de produção (CMg < CMe): cobrar P = CMg impõe prejuízo econômico à firma, violando a hipótese de convexidade do 2º Teorema.',
          reasoning:
            'No monopólio natural com CMe decrescente, P = CMg (first-best) gera RT < CT, exigindo subsídio lump-sum ou regulação second-best (P = CMe / preços de Ramsey).',
          commentary:
            'Incorreta. Rendimentos crescentes de escala violam a convexidade exigida pelo 2º Teorema: ao preço P = CMg < CMe, a firma teria prejuízo e não sobreviveria sem transferência ou tarifação regulada.',
        },
      ],
      masterSolution:
        'O 1º Teorema do Bem-Estar afirma que equilíbrios competitivos sob mercados completos e preferências localmente não saciadas são Pareto-eficientes. O 2º Teorema acrescenta a exigência de convexidade de preferências e tecnologias para provar que qualquer ponto da fronteira de Pareto pode ser descentralizado pelo sistema de preços após transferências lump-sum; na prática, como o governo não dispõe da informação privada necessária para tributos lump-sum individualizados, recorre a impostos distorcivos, enfrentando o trade-off eficiência vs. equidade.',
    },
    {
      id: 't08-q03',
      number: 3,
      topic: 'Matriz Rivalidade × Excludibilidade e Tragédia dos Comuns',
      sourceLabel: 'CEBRASPE — ANA / Especialista em Regulação',
      prompt:
        'Considere a classificação microeconômica dos bens segundo os atributos de rivalidade no consumo e excludibilidade. A respeito de recursos hídricos subterrâneos de livre acesso, rodovias pedagiadas sem congestionamento e defesa nacional, assinale a opção CORRETA:',
      options: [
        {
          id: 't08-q03-a',
          letter: 'a',
          label:
            'Aquíferos subterrâneos de livre acesso e cardumes em alto-mar são bens públicos puros, pois não são rivais nem excludentes.',
          correct: false,
          whyWrong:
            'Água bombeada de um aquífero finito ou peixe capturado por um barco não estão mais disponíveis para outros usuários: há clara RIVALIDADE no consumo.',
          reasoning:
            'Bens não excludentes porém rivais classificam-se como Recursos Comuns (common-pool resources), não como bens públicos puros.',
          commentary:
            'Incorreta. Recursos naturais abertos sujeitos à exaustão são RIVAIS e não excludentes, constituindo Recursos de Propriedade Comum, e não bens públicos puros.',
        },
        {
          id: 't08-q03-b',
          letter: 'b',
          label:
            'Uma rodovia pedagiada operando muito abaixo de sua capacidade de tráfego é um bem privado puro, pois o custo marginal social de admitir mais um veículo é elevado.',
          correct: false,
          whyWrong:
            'Abaixo do limiar de congestionamento, a entrada de um veículo adicional não reduz a velocidade dos demais (não rivalidade, CMg ≈ 0), embora o pedágio garanta excludibilidade: trata-se de um Bem de Clube.',
          reasoning:
            'A cobrança de pedágio positivo quando o CMg de uso é zero ilustra justamente o subconsumo típico dos bens de clube / monopólios naturais excludentes.',
          commentary:
            'Incorreta. Sendo excludente (pedágio) e não rival enquanto não há congestionamento, a rodovia enquadra-se como Bem de Clube; só se torna rival nos horários de engarrafamento.',
        },
        {
          id: 't08-q03-c',
          letter: 'c',
          label:
            'Aquíferos abertos são recursos comuns (rivais e não excludentes) sujeitos à sobre-exploração conhecida como Tragédia dos Comuns; rodovias pedagiadas sem congestionamento são bens de clube (não rivais e excludentes); e a defesa nacional é um bem público puro (não rival e não excludente).',
          correct: true,
          whyWrong:
            'Alternativa correta — posiciona com exatidão os três exemplos nos quadrantes correspondentes da matriz rivalidade × excludibilidade.',
          reasoning:
            'Aquífero aberto: rival + não excludente (recurso comum); rodovia pedagiada livre: não rival + excludente (bem de clube); defesa nacional: não rival + não excludente (bem público puro).',
          commentary:
            'Correta. Associa perfeitamente cada caso aos seus atributos técnicos e à sua falha característica: sobre-exploração nos recursos comuns, exclusão com CMg nulo nos bens de clube e problema do carona nos bens públicos puros.',
        },
        {
          id: 't08-q03-d',
          letter: 'd',
          label:
            'A Tragédia dos Comuns decorre do comportamento carona que leva à subutilização crônica dos recursos naturais de acesso aberto.',
          correct: false,
          whyWrong:
            'Nos recursos comuns a falha ocorre na direção oposta à subutilização: há SOBRE-EXPLORAÇÃO e esgotamento acelerado do estoque.',
          reasoning:
            'Cada extrator iguala seu retorno privado (ligado à produtividade média do recurso comum) ao seu custo privado, ignorando a externalidade negativa de exaustão imposta aos demais.',
          commentary:
            'Incorreta. A Tragédia dos Comuns caracteriza-se pelo uso excessivo (sobrepesca, superpastoreio, bombeamento predatório), e não pela subutilização.',
        },
        {
          id: 't08-q03-e',
          letter: 'e',
          label:
            'Um bem torna-se economicamente um bem público puro pelo simples fato jurídico de ser produzido por uma empresa estatal.',
          correct: false,
          whyWrong:
            'Na ciência econômica, “bem público” é definido por propriedades técnicas do consumo (não rivalidade e não excludibilidade), jamais pela titularidade jurídica do produtor.',
          reasoning:
            'Uma estatal que vende aço ou gasolina produz bens privados puros; um farol mantido por uma associação privada sem possibilidade de exclusão exibe características de bem público.',
          commentary:
            'Incorreta. Não se confunde “bem público” no Direito Administrativo (patrimônio estatal) com “bem público puro” em Microeconomia (não rivalidade + não excludibilidade).',
        },
      ],
      masterSolution:
        'Pela matriz de rivalidade e excludibilidade: (1) Recursos Comuns são rivais e não excludentes (aquíferos abertos, cardumes oceânicos), sofrendo sobre-exploração (Tragédia dos Comuns); (2) Bens de Clube são não rivais até a congestão e excludentes (rodovias pedagiadas livres, streaming); e (3) Bens Públicos Puros são simultaneamente não rivais e não excludentes (defesa nacional), sofrendo subprovisão pelo problema do carona.',
    },
    {
      id: 't08-q04',
      number: 4,
      topic: 'Bens semipúblicos e meritórios: saúde, educação básica e vacinação',
      sourceLabel: 'CEBRASPE — ANTT / Especialista em Regulação',
      prompt:
        'No debate sobre políticas sociais e regulação estatal, serviços como educação fundamental, atendimento médico-hospitalar e programas de imunização (vacinação) recebem forte provisão ou subsídio governamental. Sob o rigor da teoria das falhas de mercado e das finanças públicas (Musgrave), assinale a alternativa CORRETA:',
      options: [
        {
          id: 't08-q04-a',
          letter: 'a',
          label:
            'Tais serviços classificam-se como bens semipúblicos (quase-públicos) ou meritórios: embora sejam tecnicamente excludentes e apresentem rivalidade no atendimento individual, geram expressivas externalidades positivas difusas e atendem ao interesse público, razão pela qual o mercado privado isolado os proveria em nível subótimo.',
          correct: true,
          whyWrong:
            'Alternativa correta — explica com precisão por que saúde, educação e vacinas não são bens públicos puros, mas sim bens semipúblicos/meritórios.',
          reasoning:
            'Há excludibilidade técnica (matrícula/triagem) e rivalidade física na vaga/dose/leito, mas os transbordamentos sociais (imunidade coletiva, produtividade, cidadania) elevam BMg_social muito acima de BMg_priv.',
          commentary:
            'Correta. Distingue magistralmente bens públicos puros de bens semipúblicos/meritórios: vagas escolares, doses de vacina e leitos médicos são excludentes e rivais na ponta, mas justificam provisão gratuita, subsídio ou obrigatoriedade pelas enormes externalidades positivas e equidade.',
        },
        {
          id: 't08-q04-b',
          letter: 'b',
          label:
            'Consultas médicas e vagas em salas de aula são bens públicos puros idênticos à defesa nacional, pois é fisicamente impossível excluir qualquer cidadão e o custo marginal de atender milhões de pacientes adicionais é zero.',
          correct: false,
          whyWrong:
            'É perfeitamente possível excluir pacientes ou alunos na recepção/matrícula, e o atendimento de novos usuários exige médicos, insumos, leitos e salas adicionais (rivalidade e CMg > 0).',
          reasoning:
            'A gratuidade no SUS ou na escola pública é uma decisão política/constitucional de financiamento tributário, não uma impossibilidade técnica de exclusão.',
          commentary:
            'Incorreta. Cai na armadilha mais famosa de concursos: consultas e vagas escolares são tecnicamente excludentes e rivais a partir da capacidade instalada, logo NÃO são bens públicos puros.',
        },
        {
          id: 't08-q04-c',
          letter: 'c',
          label:
            'Como a vacinação gera externalidade positiva no consumo, o equilíbrio de livre mercado sem intervenção resultaria em excesso de pessoas vacinadas além do nível socialmente eficiente.',
          correct: false,
          whyWrong:
            'Externalidades positivas (BMg_social > BMg_priv) levam sempre à SUBPROVISÃO / SUBCONSUMO pelo mercado privado (Q_priv < Q*), nunca ao excesso.',
          reasoning:
            'O indivíduo que decide pagar pela vacina considera apenas sua proteção própria, desconsiderando a redução da cadeia de contágio para terceiros.',
          commentary:
            'Incorreta. Na presença de externalidade positiva no consumo, o benefício marginal privado é menor que o social, provocando subconsumo privado e justificando subsídio/gratuidade.',
        },
        {
          id: 't08-q04-d',
          letter: 'd',
          label:
            'Bens meritórios (ou de mérito), no conceito de Richard Musgrave, são aqueles cujo consumo o Estado busca reprimir mediante tributação punitiva, como cigarros e bebidas alcoólicas.',
          correct: false,
          whyWrong:
            'Cigarros e bebidas alcoólicas excessivas são bens DEMERITÓRIOS (demerit goods); bens meritórios são aqueles cujo consumo a sociedade deseja estimular (educação, vacinas, cultura, atenção básica).',
          reasoning:
            'Musgrave definiu bens meritórios como bens socialmente desejáveis subconsumidos por miopia informacional ou restrição orçamentária, em oposição aos bens demeritórios.',
          commentary:
            'Incorreta. Inverteu bens meritórios (educação, saúde preventiva, vacinação — incentivados pelo Estado) com bens demeritórios (tabaco, drogas — desestimulados via tributação seletiva ou restrições).',
        },
        {
          id: 't08-q04-e',
          letter: 'e',
          label:
            'A existência de escolas e hospitais privados operando paralelamente à rede estatal comprova que não há qualquer externalidade positiva associada à educação ou à saúde.',
          correct: false,
          whyWrong:
            'Bens semipúblicos permitem coexistência de oferta privada (por serem excludentes) com oferta ou subsídio público, exatamente porque o mercado privado sozinho atenderia apenas quem tem renda e ignoraria os benefícios externos.',
          reasoning:
            'Ser excludente viabiliza firmas privadas para parte da demanda, mas a cunha BMg_social > BMg_priv mantém a necessidade de atuação pública complementar ou universal.',
          commentary:
            'Incorreta. A presença de escolas e hospitais particulares decorre justamente do fato de serem bens excludentes, mas o mercado privado isolado deixaria a cobertura total muito aquém do ótimo social.',
        },
      ],
      masterSolution:
        'Educação básica, atendimento de saúde e vacinação não são bens públicos puros (pois admitem exclusão técnica e apresentam rivalidade/congestão no uso de vagas, leitos e doses), mas sim bens semipúblicos (quase-públicos) e bens meritórios (Musgrave). Sua provisão pública gratuita, subsidiada ou compulsória fundamenta-se nas intensas externalidades positivas geradas para toda a sociedade (BMg_social > BMg_priv), na correção de miopia informacional e na equidade de oportunidades.',
    },
    {
      id: 't08-q05',
      number: 5,
      topic: 'Soma vertical das demandas e Condição de Samuelson',
      sourceLabel: 'FGV — CADE / Analista',
      prompt:
        'Uma comunidade composta por dois grupos homogêneos de cidadãos (Grupo 1 e Grupo 2) avalia a instalação de G unidades de um bem público puro (luminárias de monitoramento e iluminação viária). As disposições marginais a pagar dos dois grupos são dadas por BMg₁(G) = 80 − 2G (para G ≤ 40) e BMg₂(G) = 60 − G (para G ≤ 60), e o custo marginal de instalação e manutenção é constante e igual a CMg = 50 por unidade. Pela Condição de Samuelson, a quantidade socialmente ótima G* e os respectivos preços personalizados de Lindahl (p₁^L; p₂^L) são:',
      options: [
        {
          id: 't08-q05-a',
          letter: 'a',
          label: 'G* = 15 unidades, obtidas pela soma horizontal das demandas ao preço único de 50.',
          correct: false,
          whyWrong:
            'Somar horizontalmente as quantidades aplica-se apenas a bens privados rivais; G = 15 corresponde apenas ao que o Grupo 1 compraria isoladamente se o Grupo 2 pegasse carona.',
          reasoning:
            'Se o Grupo 1 comprasse sozinho: 80 − 2G = 50 ⇒ G = 15 (e em G = 15, BMg₂ = 45 < 50, logo o Grupo 2 nada acrescentaria), evidenciando a subprovisão privada frente a G* = 30.',
          commentary:
            'Incorreta. Para bens públicos puros não se faz soma horizontal! O valor G = 15 ilustra a subprovisão voluntária privada (com o Grupo 2 atuando como free-rider), metade do ótimo social G* = 30.',
        },
        {
          id: 't08-q05-b',
          letter: 'b',
          label: 'G* = 25 unidades, com cada grupo pagando metade do custo marginal (25; 25).',
          correct: false,
          whyWrong:
            'Em G = 25, BMg₁(25) = 30 e BMg₂(25) = 35, cuja soma vertical é 65 > CMg = 50, indicando que ainda há ganhos líquidos de bem-estar em expandir G.',
          reasoning:
            'A regra de Lindahl não divide o custo necessariamente em 50%/50%, mas sim proporcionalmente ao benefício marginal de cada grupo em G*.',
          commentary:
            'Incorreta. Em G = 25 o benefício marginal social (30 + 35 = 65) ainda supera o custo marginal (50); deve-se expandir a oferta até G* = 30.',
        },
        {
          id: 't08-q05-c',
          letter: 'c',
          label: 'G* = 45 unidades, obtendo-se p₁^L = −10 e p₂^L = 60.',
          correct: false,
          whyWrong:
            'Para G > 40 a disposição marginal a pagar de um bem público livremente disponível sem dano não se torna negativa (trunca-se em zero: BMg₁ = 0 para G ≥ 40).',
          reasoning:
            'Além disso, mesmo na fórmula linear irrestrita, 140 − 3G = 50 resulta em G* = 30 ≤ 40, onde ambos os benefícios marginais são estritamente positivos.',
          commentary:
            'Incorreta. Erro algébrico na resolução de 140 − 3G = 50 e violação da não negatividade da disposição a pagar.',
        },
        {
          id: 't08-q05-d',
          letter: 'd',
          label: 'G* = 25 unidades, obtidas pela soma horizontal Q(P) = (40 − 0,5P) + (60 − P) = 100 − 1,5P avaliada em P = 50.',
          correct: false,
          whyWrong:
            'Inverteu as funções para realizar soma horizontal Q(50) = 15 + 10 = 25, procedimento válido unicamente para bens privados em que cada unidade comprada por um grupo não pode ser consumida pelo outro.',
          reasoning:
            'Como ambos os grupos usufruem simultaneamente das mesmas luminárias G, somam-se verticalmente os preços de reserva para o mesmo G.',
          commentary:
            'Incorreta. Calculou a soma horizontal das quantidades (15 + 10 = 25), erro clássico cobrado pela FGV para testar quem confunde agregação de bem privado com agregação de bem público.',
        },
        {
          id: 't08-q05-e',
          letter: 'e',
          label: 'G* = 30 unidades, obtidas pela soma vertical BMg₁(G) + BMg₂(G) = CMg, com preços de Lindahl p₁^L = 20 e p₂^L = 30.',
          correct: true,
          whyWrong:
            'Alternativa correta — realiza a soma vertical 140 − 3G = 50 ⇒ G* = 30 (≤ 40) e verifica BMg₁(30) = 20 e BMg₂(30) = 30, somando 50.',
          reasoning:
            'Para G ≤ 40, ∑BMgᵢ(G) = (80 − 2G) + (60 − G) = 140 − 3G. Igualando a CMg = 50: 3G* = 90 ⇒ G* = 30. Preços de Lindahl: p₁^L = BMg₁(30) = 80 − 60 = 20 e p₂^L = BMg₂(30) = 60 − 30 = 30 (20 + 30 = 50).',
          commentary:
            'Correta. Aplicando a Condição de Samuelson (soma vertical): (80 − 2G) + (60 − G) = 50 ⇒ 140 − 3G = 50 ⇒ G* = 30. Em G* = 30, os benefícios marginais positivos são p₁^L = 20 e p₂^L = 30, financiando exatamente o CMg = 50.',
        },
      ],
      masterSolution:
        'Para um bem público puro, todos consomem simultaneamente o mesmo nível G, exigindo a soma vertical das demandas individuais (Condição de Samuelson): BMg_social(G) = BMg₁(G) + BMg₂(G) = (80 − 2G) + (60 − G) = 140 − 3G (válida para G ≤ 40). Igualando ao custo marginal CMg = 50: 140 − 3G* = 50 ⇒ G* = 30 unidades. Avaliando cada demanda em G* = 30, obtêm-se os preços personalizados de Lindahl: p₁^L = 80 − 2(30) = 20 e p₂^L = 60 − 30 = 30, cuja soma é 20 + 30 = 50 = CMg.',
    },
    {
      id: 't08-q06',
      number: 6,
      topic: 'Cálculo do Imposto de Pigou em externalidade negativa',
      sourceLabel: 'FGV — EPE / Analista de Pesquisa Energética',
      prompt:
        'Um setor industrial perfeitamente competitivo enfrenta a curva de demanda inversa P = 150 − Q e apresenta custo marginal privado agregado CMg_priv(Q) = 30 + Q. A geração de resíduos durante a fabricação impõe à população vizinha um dano marginal externo crescente dado por CMg_ext(Q) = 0,5Q. Assinale a alternativa que apresenta CORRETAMENTE a quantidade produzida no equilíbrio privado sem regulação (Q_priv), a quantidade socialmente ótima (Q*) e a alíquota unitária exata do Imposto de Pigou (t*) capaz de restaurar a eficiência alocativa:',
      options: [
        {
          id: 't08-q06-a',
          letter: 'a',
          label: 'Q_priv = 60; Q* = 48; e imposto unitário de Pigou t* = 30.',
          correct: false,
          whyWrong:
            'Calibrou erroneamente o imposto pelo dano marginal externo avaliado na quantidade privada inicial [CMg_ext(60) = 30], o que contrairia a produção para Q = 45 < Q* = 48.',
          reasoning:
            'Quando o dano marginal externo varia com Q, o tributo pigouviano ótimo deve ser igual a CMg_ext(Q*) = 0,5 × 48 = 24, e não CMg_ext(Q_priv) = 30.',
          commentary:
            'Incorreta. Armadilha clássica de prova: t = 30 é o dano marginal no laissez-faire (Q = 60). Se o governo cobrasse t = 30, teríamos 30 + Q + 30 = 150 − Q ⇒ Q = 45 (sobretributação). O correto é t* = CMg_ext(48) = 24.',
        },
        {
          id: 't08-q06-b',
          letter: 'b',
          label: 'Q_priv = 60; Q* = 48; e imposto unitário de Pigou t* = 24.',
          correct: true,
          whyWrong:
            'Alternativa correta — obtém Q_priv = 60, Q* = 48 e calibra t* exatamente pelo dano marginal externo no ótimo social: CMg_ext(48) = 24.',
          reasoning:
            'Privado: 150 − Q = 30 + Q ⇒ Q_priv = 60. Social: CMg_social = 30 + 1,5Q = 150 − Q ⇒ 2,5Q* = 120 ⇒ Q* = 48. Imposto de Pigou: t* = CMg_ext(Q*) = 0,5 × 48 = 24 (verificação: 30 + Q + 24 = 150 − Q ⇒ 2Q = 96 ⇒ Q = 48).',
          commentary:
            'Correta. Sem regulação: 150 − Q = 30 + Q ⇒ Q_priv = 60. No ótimo social: 150 − Q* = 30 + Q* + 0,5Q* ⇒ 2,5Q* = 120 ⇒ Q* = 48. O tributo pigouviano deve valer o dano marginal externo em Q* = 48: t* = 0,5 × 48 = 24.',
        },
        {
          id: 't08-q06-c',
          letter: 'c',
          label: 'Q_priv = 48; Q* = 60; e subsídio unitário de Pigou s* = 24.',
          correct: false,
          whyWrong:
            'Inverteu o sentido da externalidade negativa: como há poluição (CMg_social > CMg_priv), o mercado desregulado superproduz (60 > 48) e requer imposto, jamais subsídio.',
          reasoning:
            'Subsídios pigouvianos destinam-se apenas a externalidades positivas (onde Q_priv < Q*).',
          commentary:
            'Incorreta. Em externalidades negativas a quantidade privada excede a socialmente eficiente (60 > 48), exigindo tributo corretivo para contrair a atividade poluidora.',
        },
        {
          id: 't08-q06-d',
          letter: 'd',
          label: 'Q_priv = 60; Q* = 0; pois a eficiência alocativa exige a erradicação absoluta de toda poluição física.',
          correct: false,
          whyWrong:
            'O nível ótimo de poluição em Economia Ambiental raramente é zero, pois zerar emissões exigiria renunciar integralmente a bens cujo benefício marginal supera o custo social total nas primeiras unidades.',
          reasoning:
            'Em Q = 0, o benefício marginal da primeira unidade do bem é 150, enquanto seu custo marginal social total é apenas 30.',
          commentary:
            'Incorreta. Eficiência alocativa não significa poluição zero a qualquer custo, mas igualar o benefício marginal social do produto ao seu custo marginal social (incluindo o dano ambiental), o que ocorre em Q* = 48.',
        },
        {
          id: 't08-q06-e',
          letter: 'e',
          label: 'Q_priv = 75; Q* = 50; e imposto unitário de Pigou t* = 25.',
          correct: false,
          whyWrong:
            'Ignorou a inclinação do custo marginal privado ao calcular Q_priv e errou a soma de CMg_priv + CMg_ext.',
          reasoning:
            'De 150 − Q = 30 + Q tem-se 2Q = 120 ⇒ Q_priv = 60 (não 75), e de 150 − Q = 30 + 1,5Q tem-se 2,5Q = 120 ⇒ Q* = 48 (não 50).',
          commentary:
            'Incorreta. Os valores algébricos corretos derivados de P = CMg_priv e P = CMg_social são Q_priv = 60, Q* = 48 e t* = 24.',
        },
      ],
      masterSolution:
        'Equilíbrio privado desregulado (BMg = CMg_priv): 150 − Q = 30 + Q ⇒ 2Q = 120 ⇒ Q_priv = 60. Custo marginal social: CMg_social(Q) = CMg_priv(Q) + CMg_ext(Q) = 30 + Q + 0,5Q = 30 + 1,5Q. Equilíbrio socialmente ótimo (BMg = CMg_social): 150 − Q* = 30 + 1,5Q* ⇒ 2,5Q* = 120 ⇒ Q* = 48. O Imposto de Pigou unitário deve igualar o dano marginal externo avaliado no ótimo social Q* = 48: t* = CMg_ext(48) = 0,5 × 48 = 24.',
    },
    {
      id: 't08-q07',
      number: 7,
      topic: 'Teorema de Coase e mercados de cotas transferíveis (cap-and-trade)',
      sourceLabel: 'CEBRASPE — ANP / Especialista em Regulação',
      prompt:
        'A correção de externalidades ambientais pode apoiar-se tanto em soluções descentralizadas de barganha privada (Teorema de Coase) quanto em instrumentos regulatórios de mercado, como licenças de emissão comercializáveis (cap-and-trade). Sobre esses mecanismos, assinale a alternativa CORRETA:',
      options: [
        {
          id: 't08-q07-a',
          letter: 'a',
          label:
            'Pelo Teorema de Coase, quando os custos de transação são nulos e os direitos de propriedade estão bem definidos, não apenas o nível final de produção/poluição independe da titularidade inicial do direito, como também a distribuição final de riqueza entre as partes permanece idêntica.',
          correct: false,
          whyWrong:
            'A alocação eficiente Q* independe de quem recebe o direito (sem efeitos-renda), MAS a distribuição de riqueza muda radicalmente, pois quem detém o direito recebe pagamento da outra parte.',
          reasoning:
            'O direito de propriedade é um ativo valioso: atribuí-lo à vítima obriga o poluidor a pagar à vítima; atribuí-lo ao poluidor obriga a vítima a pagar ao poluidor.',
          commentary:
            'Incorreta. Pegadinha clássica sobre Coase: a eficiência alocativa (Q*) independe da atribuição inicial dos direitos de propriedade, porém a distribuição patrimonial de renda/riqueza depende diretamente de quem recebe o direito!',
        },
        {
          id: 't08-q07-b',
          letter: 'b',
          label:
            'A barganha coasiana resolve com facilidade a poluição atmosférica urbana gerada por milhões de veículos e sofrida por milhões de habitantes, pois o grande número de envolvidos reduz os custos de transação a zero.',
          correct: false,
          whyWrong:
            'Quanto maior e mais difuso o número de agentes envolvidos, maiores são os custos de coordenação, informação, free-riding e hold-out, inviabilizando o Teorema de Coase.',
          reasoning:
            'Soluções coasianas funcionam apenas em disputas localizadas com pouquíssimas partes claramente identificáveis.',
          commentary:
            'Incorreta. Externalidades difusas com milhares ou milhões de partes apresentam custos de transação proibitivos e problemas severos de carona, impedindo a negociação privada coasiana.',
        },
        {
          id: 't08-q07-c',
          letter: 'c',
          label:
            'Normas rígidas de comando e controle que impõem exatamente o mesmo corte percentual de emissões a fábricas com tecnologias muito distintas atingem a meta ambiental ao menor custo total possível para a sociedade.',
          correct: false,
          whyWrong:
            'Cortes uniformes entre firmas heterogêneas deixam os custos marginais de abatimento diferentes entre as plantas, violando a condição de minimização do custo agregado de despoluição.',
          reasoning:
            'A custo-efetividade exige que todas as firmas igualem seus custos marginais de abatimento, o que é alcançado por impostos pigouvianos ou licenças negociáveis, não por cotas fixas intransferíveis.',
          commentary:
            'Incorreta. Limites uniformes intransferíveis (comando e controle) são economicamente mais caros quando há heterogeneidade tecnológica, pois obrigam plantas de abatimento caríssimo a cortar o mesmo que plantas de abatimento barato.',
        },
        {
          id: 't08-q07-d',
          letter: 'd',
          label:
            'Sob direitos de propriedade bem definidos, informação simétrica, ausência de efeitos-renda e custos de transação nulos, a barganha de Coase atinge o ótimo de Pareto independentemente da alocação inicial dos direitos; já sob altos custos de transação, um sistema cap-and-trade atinge a meta agregada ao menor custo social ao equalizar os custos marginais de abatimento entre as firmas.',
          correct: true,
          whyWrong:
            'Alternativa correta — reúne todas as hipóteses exatas do Teorema de Coase e a propriedade de custo-efetividade das licenças transferíveis.',
          reasoning:
            'Coase exige direitos definidos + custos de transação zero (+ ausência de efeito-renda para invariância de Q*); já no cap-and-trade cada firma negocia até que seu CMg de abatimento iguale o preço único de mercado da permissão.',
          commentary:
            'Correta. Enuncia com completo rigor técnico o Teorema de Coase (incluindo a ressalva de efeitos-renda e custos de transação nulos) e explica por que o comércio de emissões minimiza o custo total de abatimento.',
        },
        {
          id: 't08-q07-e',
          letter: 'e',
          label:
            'As chamadas externalidades pecuniárias — como a elevação do preço dos insumos provocada pela expansão da demanda em um mercado competitivo — geram peso morto idêntico ao da poluição física e exigem tributação pigouviana.',
          correct: false,
          whyWrong:
            'Externalidades pecuniárias transitam integralmente pelo sistema de preços em mercados completos e não geram nenhuma ineficiência alocativa de Pareto.',
          reasoning:
            'Apenas externalidades tecnológicas/reais (fora do mecanismo de preços) criam divergência entre custo marginal privado e social.',
          commentary:
            'Incorreta. Externalidades pecuniárias refletem apenas sinais legítimos de escassez relativa transmitidos via preços de mercado, não constituindo falha alocativa nem exigindo imposto de Pigou.',
        },
      ],
      masterSolution:
        'O Teorema de Coase (1960) demonstra que, com direitos de propriedade bem definidos, informação simétrica e custos de transação nulos (além de ausência de efeitos-renda), a negociação voluntária alcança a alocação eficiente Q* independentemente de quem detenha inicialmente o direito (embora a distribuição de riqueza dependa dessa atribuição). Quando há muitas partes e altos custos de transação, instrumentos econômicos como o cap-and-trade fixam a quantidade agregada Q* e minimizam o custo total de abatimento ao equalizar os custos marginais de despoluição pelo preço da licença.',
    },
    {
      id: 't08-q08',
      number: 8,
      topic: 'Seleção Adversa (Akerlof) vs. Risco Moral',
      sourceLabel: 'CEBRASPE — ANS / Especialista em Regulação de Saúde Suplementar',
      prompt:
        'Nos mercados regulados de saúde suplementar, seguros e concessões de infraestrutura, a assimetria de informação manifesta-se em diferentes etapas da relação contratual. Acerca da distinção teórica e prática entre Seleção Adversa e Risco Moral, assinale a opção CORRETA:',
      options: [
        {
          id: 't08-q08-a',
          letter: 'a',
          label:
            'A seleção adversa é um problema exclusivamente pós-contratual decorrente da impossibilidade de a operadora monitorar os hábitos preventivos do beneficiário após a adesão ao plano.',
          correct: false,
          whyWrong:
            'Mudança de comportamento ou redução de esforço preventivo APÓS a assinatura do contrato define o Risco Moral (ação oculta), não a seleção adversa.',
          reasoning:
            'A seleção adversa é estritamente pré-contratual (informação oculta sobre o tipo/risco já existente antes da contratação).',
          commentary:
            'Incorreta. Descreveu o Risco Moral (pós-contratual). A seleção adversa ocorre ANTES da assinatura do contrato, na composição da carteira de aderentes.',
        },
        {
          id: 't08-q08-b',
          letter: 'b',
          label:
            'No modelo dos “limões” de George Akerlof, a assimetria informacional faz com que apenas os bens de altíssima qualidade permaneçam no mercado, expulsando os bens defeituosos.',
          correct: false,
          whyWrong:
            'O efeito de Akerlof opera exatamente na direção contrária: o preço baseado na qualidade média expulsa os bens bons (“pêssegos”) e deixa no mercado apenas os bens ruins (“limões”).',
          reasoning:
            'Como o preço médio é inferior ao valor de reserva dos donos de bens de alta qualidade, a seleção opera adversamente contra a boa qualidade.',
          commentary:
            'Incorreta. Em Akerlof (1970), os maus produtos expulsam os bons do mercado, podendo levar ao desaparecimento completo das transações.',
        },
        {
          id: 't08-q08-c',
          letter: 'c',
          label:
            'A seleção adversa é pré-contratual (tipo oculto) e pode desencadear a “espiral de morte” em planos individuais de saúde quando prêmios médios afastam jovens saudáveis e concentram altos riscos; já o risco moral é pós-contratual (ação oculta), exemplificado pela sobreutilização de exames quando o usuário não arca com custo marginal no ato do consumo.',
          correct: true,
          whyWrong:
            'Alternativa correta — diferencia com perfeição cronológica, teórica e setorial a seleção adversa pré-contratual do risco moral pós-contratual.',
          reasoning:
            'Pré-contrato (hidden type): indivíduos com doenças preexistentes não observadas aderem mais ao prêmio médio (seleção adversa). Pós-contrato (hidden action): cobertura integral reduz o preço marginal percebido a zero, inflando a demanda por procedimentos (risco moral).',
          commentary:
            'Correta. Sintetiza com rigor os dois conceitos na regulação de saúde suplementar: seleção adversa na formação adversa do pool de risco (pré-contrato) e risco moral na mudança de conduta/sobreconsumo após estar segurado (pós-contrato).',
        },
        {
          id: 't08-q08-d',
          letter: 'd',
          label:
            'No mercado de crédito analisado por Stiglitz e Weiss, o banco elimina totalmente a seleção adversa bastando elevar indefinidamente a taxa de juros cobrada de todos os tomadores.',
          correct: false,
          whyWrong:
            'Elevar a taxa de juros agrava a seleção adversa (afasta projetos seguros de retorno moderado e atrai apenas projetos de altíssimo risco), razão pela qual bancos preferem racionar crédito.',
          reasoning:
            'Por causa da responsabilidade limitada na falência, projetos muito arriscados aceitam juros proibitivos que inviabilizam bons pagadores.',
          commentary:
            'Incorreta. Stiglitz e Weiss (1981) demonstraram exatamente o oposto: subir juros piora a qualidade média da carteira (seleção adversa) e induz escolhas mais arriscadas (risco moral), gerando equilíbrio com racionamento de crédito.',
        },
        {
          id: 't08-q08-e',
          letter: 'e',
          label:
            'Na regulação tarifária de monopólios naturais, o regime de custo do serviço (taxa interna de retorno garantida) elimina o risco moral gerencial de inflar custos operacionais.',
          correct: false,
          whyWrong:
            'O regime de custo do serviço (rate-of-return) agrava o risco moral de baixa eficiência produtiva (baixo esforço de corte de custos e efeito Averch-Johnson de sobreinvestimento), pois custos maiores são repassados à tarifa.',
          reasoning:
            'Para combater esse risco moral pós-contratual, agências adotam regulação por incentivos como o Price-Cap (teto de preços), que desvincula a tarifa do custo realizado da firma no ciclo.',
          commentary:
            'Incorreta. Garantir o repasse integral de custos enfraquece o esforço gerencial de eficiência (risco moral); quem mitiga esse risco moral é a regulação por incentivos (Price-Cap / Yardstick Competition).',
        },
      ],
      masterSolution:
        'A Seleção Adversa ocorre antes do contrato (informação oculta sobre o tipo/qualidade): o preço ou prêmio baseado na média expulsa os bons tipos/baixos riscos e retém os maus tipos/altos riscos (mercado de “limões” de Akerlof, espiral de morte em planos de saúde, racionamento de crédito). O Risco Moral ocorre após o contrato (ação oculta): protegido pela cobertura contratual ou pelo repasse garantido de custos, o agente reduz seu esforço preventivo/produtivo ou sobreconsome serviços.',
    },
    {
      id: 't08-q09',
      number: 9,
      topic: 'Sinalização (Spence) vs. Triagem / Screening (Rothschild-Stiglitz)',
      sourceLabel: 'FGV — CADE / Analista',
      prompt:
        'Para mitigar ineficiências causadas por informação oculta pré-contratual, agentes econômicos recorrem a estratégias de Sinalização (Signaling, de Michael Spence) e de Triagem ou Autosseleção (Screening, de Rothschild e Stiglitz). Assinale a alternativa que distingue CORRETAMENTE esses dois mecanismos:',
      options: [
        {
          id: 't08-q09-a',
          letter: 'a',
          label:
            'Na sinalização, a parte desinformada oferece um menu de contratos; na triagem, a parte informada emite gratuitamente uma declaração verbal garantindo sua alta qualidade.',
          correct: false,
          whyWrong:
            'Inverteu quem toma a iniciativa em cada mecanismo e ignorou que declarações sem custo diferencial (cheap talk) não separam tipos em equilíbrio.',
          reasoning:
            'Sinalização parte do agente INFORMADO via ação custosa; Screening parte do principal DESINFORMADO via menu de contratos.',
          commentary:
            'Incorreta. Os polos estão trocados (sinalização = parte informada; triagem/screening = parte desinformada) e mera declaração verbal gratuita seria imitada por todos os maus tipos (cheap talk).',
        },
        {
          id: 't08-q09-b',
          letter: 'b',
          label:
            'No modelo de sinalização educacional de Spence, um diploma só funciona como sinal separador se o custo marginal de obtê-lo for exatamente idêntico para trabalhadores de alta e de baixa produtividade.',
          correct: false,
          whyWrong:
            'Se o custo de sinalizar fosse igual para ambos os tipos, o tipo de baixa produtividade imitaria o sinal pelo mesmo ganho salarial, destruindo o equilíbrio separador.',
          reasoning:
            'A condição indispensável de Spence (single-crossing property) exige que o custo marginal do sinal seja MENOR para o tipo de alta qualidade/produtividade.',
          commentary:
            'Incorreta. Para existir equilíbrio separador em Spence, é obrigatório valer a condição de cruzamento único: obter o diploma (ou oferecer garantia longa) precisa ser menos custoso para o tipo bom do que para o tipo ruim.',
        },
        {
          id: 't08-q09-c',
          letter: 'c',
          label:
            'Quando uma seguradora de automóveis disponibiliza uma tabela com opções combinando “prêmio reduzido + franquia elevada” versus “prêmio elevado + franquia reduzida”, está praticando sinalização da parte informada.',
          correct: false,
          whyWrong:
            'A seguradora é a parte DESINFORMADA sobre a prudência individual do motorista ao desenhar o menu de apólices; logo, trata-se de Triagem (Screening), e não de sinalização.',
          reasoning:
            'No menu de Rothschild-Stiglitz, motoristas de baixo risco escolhem voluntariamente a franquia alta em troca do prêmio menor, autodeclarando seu tipo.',
          commentary:
            'Incorreta. O oferecimento de menus de franquia × prêmio pela seguradora (parte desinformada) para induzir autosseleção dos segurados é o exemplo canônico de Screening (Triagem), não de sinalização.',
        },
        {
          id: 't08-q09-d',
          letter: 'd',
          label:
            'Tanto a sinalização quanto o screening destinam-se exclusivamente a punir desvios morais pós-contratuais em jogos repetidos de cartel.',
          correct: false,
          whyWrong:
            'Sinalização e screening são soluções microeconômicas voltadas primordialmente à revelação de informação privada PRÉ-CONTRATUAL (seleção adversa), não a cartéis.',
          reasoning:
            'Ambos os mecanismos atuam na formação do contrato para separar tipos ocultos (qualidade do produto, produtividade do trabalhador, risco do cliente).',
          commentary:
            'Incorreta. Sinalização e screening tratam da revelação crível de tipos ocultos sob seleção adversa pré-contratual, nada tendo a ver com punição de cartéis.',
        },
        {
          id: 't08-q09-e',
          letter: 'e',
          label:
            'Na sinalização, a parte informada adota antes do contrato uma ação observável cujo custo marginal é menor para o tipo de alta qualidade (como garantia estendida de fábrica ou diploma exigente); no screening, a parte desinformada propõe um menu de contratos compatível em incentivos (como opções de prêmio versus franquia) que induz cada tipo a se autosselecionar.',
          correct: true,
          whyWrong:
            'Alternativa correta — contrasta com total precisão quem toma a iniciativa, a condição matemática de separação (single-crossing / compatibilidade de incentivos) e os exemplos canônicos.',
          reasoning:
            'Spence (1973): informado move primeiro com sinal diferencialmente custoso. Rothschild-Stiglitz (1976): desinformado move primeiro desenhando menu que satisfaz restrições de participação e compatibilidade de incentivos.',
          commentary:
            'Correta. Define com exatidão os dois mecanismos: na Sinalização o agente informado diferencia-se por um sinal custoso que o tipo ruim não tem incentivo a copiar; na Triagem (Screening) o principal desinformado desenha menus de autosseleção.',
        },
      ],
      masterSolution:
        'Sinalização (Spence, 1973) e Triagem/Screening (Rothschild & Stiglitz, 1976) combatem a seleção adversa pré-contratual invertendo quem toma a iniciativa: na Sinalização, a parte informada age primeiro emitindo um sinal observável que obedece à condição de cruzamento único (mais barato para o tipo bom do que para o tipo ruim, como garantias longas ou diplomas); no Screening, a parte desinformada age primeiro oferecendo um menu de contratos compatível em incentivos (como combinações prêmio × franquia) que leva cada tipo a revelar sua informação privada pela própria escolha.',
    },
  ],
};
