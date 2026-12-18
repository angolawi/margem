import type { Domain } from './curriculum';

export interface GlossaryEntry {
  term: string;
  domain: Domain;
  eli5: string;
  technical: string;
  exampleBr: string;
  lessonSlug?: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Custo de oportunidade',
    domain: 'micro',
    eli5: 'É o valor da melhor alternativa que você precisou abandonar quando fez uma escolha.',
    technical: 'Benefício líquido esperado da segunda melhor opção mutuamente exclusiva descartada ao alocar um recurso escasso.',
    exampleBr: 'Escolher ir ao show grátis no sábado em vez de fazer um plantão de R$ 200 custa R$ 200 em custo de oportunidade.',
    lessonSlug: 'escassez-custo-oportunidade',
  },
  {
    term: 'FPP (Fronteira de Possibilidades de Produção)',
    domain: 'micro',
    eli5: 'É a linha de “limite máximo” que mostra todas as combinações de dois produtos que um país consegue fazer usando tudo o que tem.',
    technical: 'Curva que delimita o conjunto de produção eficiente dados os fatores produtivos disponíveis e a tecnologia vigente.',
    exampleBr: 'Escolher entre dedicar mais terra e trabalho à soja ou à fabricação de máquinas industriais.',
    lessonSlug: 'escassez-custo-oportunidade',
  },
  {
    term: 'Vantagem comparativa',
    domain: 'micro',
    eli5: 'É conseguir fazer algo abrindo mão de menos outra coisa do que seu parceiro — mesmo que você seja melhor (ou pior) em tudo.',
    technical: 'Capacidade de um agente ou país produzir um bem a um custo de oportunidade marginal inferior ao de outro produtor.',
    exampleBr: 'Mesmo podendo fabricar peças eletrônicas, o Brasil tem menor custo de oportunidade em soja e petróleo, ganhando ao trocar.',
    lessonSlug: 'escassez-custo-oportunidade',
  },
  {
    term: 'Elasticidade-preço da demanda',
    domain: 'micro',
    eli5: 'Mede o quanto a quantidade comprada encolhe (ou cresce) em porcentagem quando o preço muda 1%.',
    technical: 'Razão entre a variação percentual da quantidade demandada e a variação percentual do preço do próprio bem (Ep = ΔQ% / ΔP%).',
    exampleBr: 'Sal e remédios contínuos são inelásticos; gasolina para quem tem carro flex com etanol barato é mais elástica.',
    lessonSlug: 'elasticidades',
  },
  {
    term: 'Elasticidade cruzada',
    domain: 'micro',
    eli5: 'Mostra quanto a compra de um produto muda quando o preço de OUTRO produto sobe ou cai.',
    technical: 'Ec = ΔQa% / ΔPb%. Positiva para bens substitutos e negativa para bens complementares.',
    exampleBr: 'Em 2024, com o etanol competitivo frente à gasolina, as vendas de etanol hidratado subiram 33,4% enquanto a gasolina caiu 4% (ANP).',
    lessonSlug: 'elasticidades',
  },
  {
    term: 'Demanda (curva de demanda)',
    domain: 'micro',
    eli5: 'É a lista de quantas unidades as pessoas topariam comprar em cada preço possível, se o resto da vida delas não mudar.',
    technical: 'Relação funcional entre o preço de um bem e a quantidade demandada por período, mantidos constantes renda, preferências, expectativas e preços de bens relacionados (ceteris paribus).',
    exampleBr: 'Quantos pacotes de café de 500 g uma cidade compraria se o pacote custasse R$ 20, R$ 30 ou R$ 40.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Oferta (curva de oferta)',
    domain: 'micro',
    eli5: 'É a lista de quantas unidades os produtores topam colocar à venda em cada preço. Quanto melhor o preço, mais vale a pena produzir.',
    technical: 'Relação entre o preço de mercado e a quantidade ofertada por período, dados tecnologia, preços dos insumos e número de firmas.',
    exampleBr: 'Com a saca do café arábica em alta, fazendas colhem até áreas mais difíceis e investem em adubação.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Equilíbrio de mercado',
    domain: 'micro',
    eli5: 'É o preço exato em que não falta produto na prateleira nem sobra estoque encalhado — quem quer comprar naquele preço acha quem queira vender.',
    technical: 'Par (Q*, P*) em que a quantidade demandada iguala a quantidade ofertada (Qd(P*) = Qo(P*)), eliminando pressões de alta ou baixa no preço.',
    exampleBr: 'Na feira, no meio da manhã, o preço do tomate onde o feirante vende as caixas no ritmo certo sem fila nem sobra.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Deslocamento da curva',
    domain: 'micro',
    eli5: 'Quando a curva inteira anda para o lado porque mudou algo além do preço — como a renda das famílias ou uma seca na lavoura.',
    technical: 'Alteração na quantidade demandada ou ofertada a todos os níveis de preço causada por mudança em um determinante exógeno (fora dos eixos P e Q).',
    exampleBr: 'A seca em Minas Gerais e São Paulo em 2024 reduziu a oferta de café em qualquer preço, deslocando a curva para a esquerda.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Movimento ao longo da curva',
    domain: 'micro',
    eli5: 'É apenas escorregar de um ponto para outro na mesma curva porque o preço do próprio produto mudou.',
    technical: 'Variação na quantidade demandada (ou ofertada) induzida exclusivamente por variação no preço do próprio bem, mantidos constantes os demais determinantes.',
    exampleBr: 'O supermercado dá 20% de desconto no café e você leva dois pacotes em vez de um: a demanda não mudou, a quantidade demandada subiu.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Escassez (excesso de demanda)',
    domain: 'micro',
    eli5: 'Acontece quando o preço está baixo demais: tem mais gente querendo comprar do que produto disponível.',
    technical: 'Situação em que Qd(P) > Qo(P) a um preço P < P*, gerando racionamento por filas ou pressão altista sobre os preços.',
    exampleBr: 'Ingressos de show vendidos muito abaixo do que o público topa pagar esgotam em segundos.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Excesso de oferta (superávit)',
    domain: 'micro',
    eli5: 'Acontece quando o preço está alto demais: o vendedor produz muito, mas poucos compradores topam pagar.',
    technical: 'Situação em que Qo(P) > Qd(P) a um preço P > P*, provocando acúmulo indesejado de estoques e pressão de queda nos preços.',
    exampleBr: 'Ovos de Páscoa na segunda-feira após o feriado: encalham até o mercado baixar o preço.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Excedente do consumidor (EC)',
    domain: 'micro',
    eli5: 'É o “alívio” no bolso: a diferença entre o máximo que você toparia pagar por algo e o preço menor que realmente pagou.',
    technical: 'Área abaixo da curva de demanda e acima do preço de mercado, até a quantidade negociada.',
    exampleBr: 'Você pagaria até R$ 40 pelo seu café preferido, mas encontra por R$ 30 — seu excedente é R$ 10.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Excedente do produtor (EP)',
    domain: 'micro',
    eli5: 'É o ganho extra de quem vende acima do menor preço que já cobriria seu custo para produzir aquela unidade.',
    technical: 'Área acima da curva de oferta (custo marginal) e abaixo do preço de mercado, até a quantidade vendida.',
    exampleBr: 'A torrefação precisava de pelo menos R$ 18 para cobrir o custo de um pacote extra e vende por R$ 30.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'Ceteris paribus',
    domain: 'micro',
    eli5: 'Expressão em latim para “fingindo que todo o resto ficou parado” — usada para isolar o efeito de uma mudança por vez.',
    technical: 'Hipótese analítica que mantém constantes todas as variáveis exógenas enquanto se avalia o impacto de uma única variável de interesse.',
    exampleBr: 'Estudar o efeito do preço do café na compra de pacotes assumindo que salário, clima e preço do chá não mudaram.',
    lessonSlug: 'oferta-e-demanda',
  },
  {
    term: 'IPCA',
    domain: 'macro',
    eli5: 'É a régua oficial que mede quanto subiu o preço de uma cesta típica de compras das famílias brasileiras.',
    technical: 'Índice Nacional de Preços ao Consumidor Amplo, calculado mensalmente pelo IBGE; referência do sistema de metas de inflação do Brasil.',
    exampleBr: 'Em abril de 2025, o subitem café moído no IPCA acumulou alta de 80,2% em 12 meses (IBGE).',
    lessonSlug: 'pib-inflacao-desemprego',
  },
  {
    term: 'Taxa Selic',
    domain: 'macro',
    eli5: 'É o juro básico da economia brasileira, definido pelo Banco Central, que serve de bússola para empréstimos, financiamentos e investimentos.',
    technical: 'Taxa média ajustada dos financiamentos diários no Sistema Especial de Liquidação e de Custódia lastreados em títulos públicos federais; sua meta é fixada pelo Copom.',
    exampleBr: 'Quando o Copom sobe a Selic, parcelar no cartão ou financiar um imóvel tende a ficar mais caro, esfriando a demanda.',
    lessonSlug: 'moeda-bancos-selic',
  },
];
