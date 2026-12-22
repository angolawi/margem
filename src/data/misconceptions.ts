import type { Domain } from './curriculum';

export interface Misconception {
  id: string;
  domain: Domain;
  lessonSlug?: string;
  myth: string;
  reality: string;
  explanation: string;
  exampleBr: string;
  contested?: {
    note: string;
    viewA: string;
    viewB: string;
  };
}

export const MISCONCEPTIONS: Misconception[] = [
  {
    id: 'm-gratis-sem-custo',
    domain: 'micro',
    lessonSlug: 'escassez-custo-oportunidade',
    myth: '“Se não paguei em reais, então não teve custo nenhum.”',
    reality: 'Mesmo quando o preço em dinheiro é zero, existe o custo de oportunidade do seu tempo e dos recursos usados.',
    explanation:
      'Economistas somam ao gasto direto o valor da melhor alternativa que você deixou de fazer. Uma fila de duas horas para um brinde grátis custa duas horas de trabalho, estudo ou descanso.',
    exampleBr: 'Ir a um show gratuito no sábado abrindo mão de um trabalho extra de R$ 200 tem custo de oportunidade de pelo menos R$ 200.',
  },
  {
    id: 'm-comercio-soma-zero',
    domain: 'micro',
    lessonSlug: 'escassez-custo-oportunidade',
    myth: '“No comércio entre dois países, para um ganhar o outro precisa perder.”',
    reality: 'O comércio voluntário baseado em vantagem comparativa pode elevar o consumo dos dois lados ao mesmo tempo.',
    explanation:
      'Quando cada país foca no que produz com menor custo de oportunidade e troca a um preço intermediário, a produção total combinada cresce — permitindo que ambos alcancem pontos fora de suas próprias FPPs.',
    exampleBr: 'Em 2024, o Brasil exportou petróleo e soja e importou máquinas e insumos industriais, ampliando o acesso a bens que seriam mais caros de fabricar internamente.',
    contested: {
      note: 'Debate sobre especialização e desenvolvimento',
      viewA: 'Visão ortodoxa do comércio: a especialização eleva a eficiência e o bem-estar do consumidor; barreiras protecionistas encarecem insumos.',
      viewB: 'Visão estruturalista / desenvolvimentista: depender demais de commodities pode limitar o aprendizado industrial e aumentar a vulnerabilidade a ciclos de preços externos.',
    },
  },
  {
    id: 'm-inclinacao-elasticidade',
    domain: 'micro',
    lessonSlug: 'elasticidades',
    myth: '“Uma curva de demanda em linha reta tem sempre a mesma elasticidade.”',
    reality: 'A inclinação (ΔP/ΔQ) é constante na reta, mas a elasticidade (ΔQ%/ΔP%) varia do topo (elástica) até a base (inelástica).',
    explanation:
      'Quando o preço é alto e a quantidade é pequena, perder algumas unidades representa uma queda percentual enorme. Perto da base (preço baixo, quantidade grande), a mesma perda absoluta é uma fração mínima.',
    exampleBr: 'Um aumento de R$ 1 em um café de R$ 2 (+50%) pesa muito menos em % de quantidade do que em um café de R$ 10 quando quase ninguém mais está comprando.',
  },
  {
    id: 'm-subir-preco-mais-receita',
    domain: 'micro',
    lessonSlug: 'elasticidades',
    myth: '“Subir o preço de um produto sempre aumenta o faturamento da empresa.”',
    reality: 'Só aumenta quando a demanda é inelástica (|Ep| < 1). Se for elástica (|Ep| > 1), a receita total cai.',
    explanation:
      'Receita total é P × Q. Quando o preço sobe, você ganha mais por unidade, mas perde clientes. Se a perda percentual de vendas superar o aumento percentual de preço, entra menos dinheiro no caixa.',
    exampleBr: 'Se um posto sobe a gasolina enquanto o etanol do vizinho está bem barato, motoristas de carro flex migram e o faturamento da gasolina cai.',
  },
  {
    id: 'm-demanda-vs-qtd',
    domain: 'micro',
    lessonSlug: 'oferta-e-demanda',
    myth: '“Quando o preço do café sobe, a demanda por café cai.”',
    reality: 'O que cai é a quantidade demandada — um movimento ao longo da mesma curva, não um deslocamento da demanda.',
    explanation:
      'Parece detalhe de vocabulário, mas evita erros sérios de raciocínio. Se o preço cair amanhã, as pessoas voltam a comprar o mesmo de antes. A “demanda” só muda de verdade quando a curva inteira se desloca (por exemplo, mudança de renda, hábito ou preço de um substituto como o chá).',
    exampleBr: 'Na alta do café em 2024–2025, a seca deslocou a oferta para a esquerda; o preço subiu e o consumidor reduziu a quantidade demandada no carrinho.',
  },
  {
    id: 'm-preco-alto-sempre-lucro',
    domain: 'micro',
    lessonSlug: 'oferta-e-demanda',
    myth: '“Se um produto ficou mais caro, a empresa automaticamente está lucrando mais.”',
    reality: 'Depende se a alta veio de um choque de demanda ou de um choque de oferta (custos maiores).',
    explanation:
      'Quando o preço sobe porque a oferta caiu (seca, energia cara, fertilizante importado mais alto com dólar subindo), o produtor recebe mais por unidade, mas vende menos unidades e enfrenta custos maiores. Já em um choque positivo de demanda, preço e quantidade sobem juntos.',
    exampleBr: 'Produtores de café que perderam parte da safra pela estiagem viram a saca bater recorde, mas muitos tiveram menos sacas para colher.',
  },
  {
    id: 'm-tabelar-resolve',
    domain: 'micro',
    lessonSlug: 'oferta-e-demanda',
    myth: '“Se o preço subiu demais por falta de produto, basta fixar por lei um preço menor que todo mundo compra barato.”',
    reality: 'Um teto abaixo do equilíbrio cria escassez: a fila aumenta, o produto some e a quantidade total negociada diminui.',
    explanation:
      'Preços altos em uma quebra de safra são o sintoma da escassez física, não a causa. Congelar o preço abaixo do equilíbrio desestimula quem ainda poderia ofertar e incentiva quem valoriza menos o produto a comprar mais — gerando prateleiras vazias e mercado paralelo.',
    exampleBr: 'O Brasil viveu esse efeito em episódios de congelamento de preços nos anos 1980, com falta de carne e leite e cobrança de ágio.',
  },
  {
    id: 'm-imposto-recolhe',
    domain: 'micro',
    lessonSlug: 'controles-preco-impostos',
    myth: '“O imposto é sempre pago por quem emite a guia (só a empresa ou só o consumidor).”',
    reality: 'A carga econômica se divide entre compradores e vendedores conforme a elasticidade de cada lado.',
    explanation:
      'O lado que tem menos alternativas para fugir do mercado (menos elástico) acaba absorvendo a maior parte do imposto, independentemente de quem a lei obriga a recolher o boleto.',
    exampleBr: 'Mesmo quando um tributo sobre combustíveis é cobrado na refinaria ou distribuidora, parte dele aparece rapidamente na bomba do posto.',
  },
  {
    id: 'm-imprimir-dinheiro',
    domain: 'macro',
    lessonSlug: 'moeda-bancos-selic',
    myth: '“Imprimir mais dinheiro gera riqueza para um país.”',
    reality: 'Dinheiro é um meio de troca; riqueza real são bens, serviços e capacidade produtiva.',
    explanation:
      'Se a quantidade de reais em circulação cresce muito mais rápido do que a produção de alimentos, casas e serviços, mais dinheiro disputa as mesmas coisas — o resultado no médio prazo tende a ser inflação, não prosperidade.',
    exampleBr: 'Antes do Plano Real (1994), o Brasil emitia moeda continuamente para cobrir déficits e acumulava hiperinflação, sem ficar rico por isso.',
  },
  {
    id: 'm-gasto-publico',
    domain: 'macro',
    lessonSlug: 'multiplicador-politica-fiscal',
    myth: '“Todo gasto público sempre estimula fortemente a economia” — ou o oposto: “nunca estimula nada”.',
    reality: 'O tamanho do multiplicador fiscal varia conforme o estado da economia e é tema debatido entre escolas.',
    explanation:
      'Em recessões com capacidade ociosa e juros baixos, o gasto tende a multiplicar mais renda. Já perto do pleno emprego ou com dívida elevada, pode pressionar juros e inflação, deslocando investimento privado (crowding out).',
    exampleBr: 'O debate sobre arcabouço fiscal e investimentos públicos no Brasil reflete exatamente essa tensão entre estímulo de curto prazo e credibilidade da dívida.',
    contested: {
      note: 'Tema contestado entre escolas econômicas',
      viewA: 'Visão keynesiana / novo-keynesiana: em períodos de ociosidade, o multiplicador pode ser maior que 1 e a política fiscal acelera a recuperação.',
      viewB: 'Visão clássica / novo-clássica: se a dívida é alta, famílias e empresas antecipam impostos futuros e juros sobem, reduzindo o multiplicador (às vezes abaixo de 1).',
    },
  },
  {
    id: 'm-eficiencia-igualdade',
    domain: 'micro',
    lessonSlug: 'excedente-e-eficiencia',
    myth: '“Se uma economia atingiu o Ótimo de Pareto (eficiência alocativa), então a distribuição de renda é justa.”',
    reality: 'Eficiência de Pareto mede apenas ausência de desperdício nas trocas — uma alocação extremamente desigual ainda pode ser Pareto-eficiente.',
    explanation:
      'Se uma única pessoa fosse dona de quase tudo e ninguém pudesse ganhar algo sem tirar um centavo dela, a situação seria Pareto-eficiente. Pelo 2º Teorema do Bem-Estar, questões distributivas exigem políticas públicas específicas (função distributiva).',
    exampleBr: 'Tarifas de energia eficientes pelo custo marginal convivem com a Tarifa Social de Energia Elétrica para proteger famílias de baixa renda.',
  },
  {
    id: 'm-monopolio-preco-infinito',
    domain: 'micro',
    lessonSlug: 'estruturas-de-mercado',
    myth: '“Como não tem concorrentes, o monopolista pode cobrar qualquer preço que quiser e sempre lucrar mais.”',
    reality: 'O monopolista é limitado pela curva de demanda: ele sempre opera no trecho elástico (|εd| > 1), onde RMg = CMg.',
    explanation:
      'Subir o preço reduz a quantidade vendida. Acima do preço que iguala Receita Marginal ao Custo Marginal, a queda nas vendas destrói mais receita do que a economia de custos.',
    exampleBr: 'Mesmo detentora de patente exclusiva, uma farmacêutica calcula o teto de disposição a pagar de hospitais e planos antes de precificar.',
  },
  {
    id: 'm-quebrar-monopolio-natural',
    domain: 'micro',
    lessonSlug: 'estruturas-de-mercado',
    myth: '“A melhor solução para qualquer monopólio é sempre dividir a empresa em várias concorrentes pequenas.”',
    reality: 'Em um monopólio natural (subaditividade de custos), fragmentar a produção eleva o custo médio total para a sociedade.',
    explanation:
      'Quando os custos fixos de rede são gigantescos frente ao mercado local, duas ou três redes paralelas subutilizadas custam muito mais caro por usuário. Por isso regula-se a tarifa/acesso em vez de duplicar a infraestrutura física.',
    exampleBr: 'Em vez de três redes de canos de esgoto na mesma rua, o Marco do Saneamento usa leilão pelo contrato e regulação por metas da ANA/agências locais.',
  },
  {
    id: 'm-bem-publico-estatal',
    domain: 'micro',
    lessonSlug: 'externalidades-bens-publicos',
    myth: '“Bem público, em Economia, é qualquer bem ou serviço produzido por uma empresa estatal ou prefeitura.”',
    reality: 'A classificação econômica depende exclusivamente de não-rivalidade e não-excludibilidade, não de quem é o proprietário.',
    explanation:
      'Petróleo vendido por estatal é bem privado (rival e excludente). Já um espetáculo de fogos de artifício financiado por um shopping privado na praia é economicamente um bem público (não-rival e não-excludente).',
    exampleBr: 'Consultas hospitalares e vagas escolares públicas têm rivalidade quando lotam — são bens semipúblicos/meritórios providos pelo Estado, não bens públicos puros.',
  },
  {
    id: 'm-selecao-adversa-pos-contrato',
    domain: 'micro',
    lessonSlug: 'externalidades-bens-publicos',
    myth: '“Seleção adversa e risco moral são sinônimos para qualquer falta de informação no mercado.”',
    reality: 'Seleção adversa ocorre ANTES do contrato (informação/tipo oculto); risco moral ocorre DEPOIS do contrato (ação/esforço oculto).',
    explanation:
      'Na seleção adversa, o preço médio afasta os bons participantes antes da transação (Akerlof). No risco moral, o contrato assinado altera os incentivos de comportamento porque outra parte absorve o prejuízo.',
    exampleBr: 'Regras de carência e reajuste por faixa etária da ANS lidam com seleção adversa; coparticipação em exames eletivos mitiga risco moral.',
  },
  {
    id: 'm-poluicao-zero-otima',
    domain: 'micro',
    lessonSlug: 'externalidades-bens-publicos',
    myth: '“O nível economicamente eficiente de uma externalidade negativa (como poluição industrial) é sempre zero.”',
    reality: 'O ótimo social iguala Benefício Marginal Social ao Custo Marginal Social — zerar emissões quase sempre exigiria parar toda a produção.',
    explanation:
      'Eliminar as primeiras toneladas de poluição costuma ser barato e evita grande dano; eliminar o último 0,1% pode custar mais caro que o próprio benefício do produto (remédios, alimentos, energia).',
    exampleBr: 'Licenciamento ambiental e precificação de carbono buscam internalizar o dano marginal na tomada de decisão, induzindo tecnologias limpas.',
  },
  {
    id: 'm-musgrave-estabilizacao-micro',
    domain: 'regulacao',
    lessonSlug: 'governo-estabilizacao-desenvolvimento',
    myth: '“Tabelar o preço de um alimento específico no supermercado faz parte da função estabilizadora de Musgrave.”',
    reality: 'A função estabilizadora atua sobre agregados macroeconômicos (demanda agregada, juros, gasto e tributação global), não por micro-tabelamentos.',
    explanation:
      'Musgrave formulou a função estabilizadora para manter alto emprego e estabilidade do nível geral de preços via políticas fiscal e monetária. Tabelar um mercado isolado distorce a alocação e gera desabastecimento.',
    exampleBr: 'No Brasil, a estabilização do nível geral de preços cabe ao regime de metas de inflação (Copom/Selic) coordenado com o resultado fiscal primário.',
  },
  {
    id: 'm-crescimento-igual-desenvolvimento',
    domain: 'regulacao',
    lessonSlug: 'governo-estabilizacao-desenvolvimento',
    myth: '“Basta o PIB crescer alguns anos seguidos para garantir automaticamente o desenvolvimento econômico.”',
    reality: 'Crescimento é expansão quantitativa do PIB; desenvolvimento exige transformação estrutural, produtividade e melhoria de indicadores sociais.',
    explanation:
      'Um boom temporário de exportação de uma commodity bruta eleva o PIB sem necessariamente melhorar educação, saneamento, expectativa de vida ou complexidade produtiva.',
    exampleBr: 'Durante o “Milagre Econômico” (1968–1973), o PIB brasileiro cresceu ~10% a.a., mas a concentração de renda e carências de saneamento persistiram.',
  },
  {
    id: 'm-monopolio-natural-p-cmg-lucro',
    domain: 'regulacao',
    lessonSlug: 'regulacao-monopolio-price-cap',
    myth: '“Para regular um monopólio natural sem gastar dinheiro público, basta obrigar a concessionária a cobrar P = CMg.”',
    reality: 'No monopólio natural, o Custo Médio está acima do Custo Marginal (CMe > CMg): cobrar P = CMg gera prejuízo igual ao custo fixo.',
    explanation:
      'Sem subsídio direto do Tesouro ou tarifa em duas partes (assinatura fixa + uso variável), a empresa quebraria no First-Best. Por isso agências usam soluções Second-Best (P = CMe, Price-Cap ou Ramsey).',
    exampleBr: 'Concessões de rodovias e energia sem subsídio orçamentário precisam de tarifas que remunerem tanto a operação quanto o investimento amortizado na rede.',
  },
  {
    id: 'm-price-cap-dispensa-qualidade',
    domain: 'regulacao',
    lessonSlug: 'regulacao-monopolio-price-cap',
    myth: '“Como o Price-Cap (IPCA − X) incentiva a empresa a cortar custos sozinha, a agência reguladora pode fiscalizar menos a qualidade.”',
    reality: 'É exatamente o oposto: como a empresa fica com o lucro de cada real economizado, surge incentivo a cortar manutenção se a qualidade não for medida e punida.',
    explanation:
      'Na regulação pelo custo do serviço (TIR), gastar em manutenção é reembolsado; no Price-Cap, cortar equipe de reparo aumenta o lucro imediato. Por isso todo Price-Cap moderno vem acoplado a metas de qualidade.',
    exampleBr: 'A ANEEL combina teto tarifário e Fator X com o Fator Q e limites estritos de DEC (duração) e FEC (frequência de apagões), aplicando descontos tarifários se violados.',
  },
  {
    id: 'm-captura-so-corrupcao',
    domain: 'regulacao',
    lessonSlug: 'regulacao-monopolio-price-cap',
    myth: '“Captura regulatória significa apenas corrupção ilegal ou suborno direto de diretores da agência.”',
    reality: 'Na teoria econômica (Stigler/Laffont-Tirole), a captura ocorre frequentemente por vias legais: assimetria de dados, lobby organizado, porta giratória e captura cognitiva.',
    explanation:
      'Mesmo reguladores honestos dependem de estudos técnicos fornecidos pelas próprias empresas reguladas e ouvem diariamente associações setoriais muito bem financiadas, enquanto milhões de consumidores individuais não participam de consultas técnicas.',
    exampleBr: 'A exigência legal de Análise de Impacto Regulatório (AIR), dados abertos, ouvidoria independente e quarentena remunerada combate a captura informacional e institucional.',
    contested: {
      note: 'Debate entre Interesse Público e Escolha Pública',
      viewA: 'Tradição institucionalista / Interesse Público: com desenho adequado (colegiado, mandatos não coincidentes, controle social), agências corrigem falhas e destravam investimento.',
      viewB: 'Escola de Chicago / Escolha Pública (Stigler, Tullock): o risco de rent-seeking é permanente; onde houver competição viável (ou leilão pelo mercado), desregular supera regular.',
    },
  },
];
