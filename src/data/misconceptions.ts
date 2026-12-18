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
];
