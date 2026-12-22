# Margem — Economia Interativa

Site estático em português do Brasil para estudar **microeconomia** e **macroeconomia** com diagramas interativos passo a passo, simulações matemáticas reais em SVG, exemplos brasileiros verificados e recursos desenhados com base em ciência da aprendizagem.

## Stack

- **Astro 5** (`output: 'static'`, pronto para Vercel) + **TypeScript** (`strict`)
- **React 19** (ilhas interativas) + **MDX** (coleção de lições)
- **Tailwind CSS v4** (tokens claro/escuro com contraste WCAG AA)
- **SVG + Motion (`motion/react`)** com respeito a `prefers-reduced-motion`
- **Fontes locais** via `@fontsource` (`Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`)
- **Vitest** para testes automatizados do motor de simulação e da repetição espaçada
- **Persistência 100% local** em `localStorage` com exportar/importar JSON (sem backend e sem login)

## 00. Marco Zero — Capítulos Teóricos (Micro, Macro, Setor Público & Regulação)

Camada de fundamentação teórica tipo livro-texto posicionada **antes** dos laboratórios interativos (`/teoria` e `/teoria/<slug>`), com catálogo estruturado em 20 capítulos (Partes I a IV), deduções algébricas, **16 gráficos analíticos em SVG**, quadros comparativos e **71 questões de concurso (FGV e CEBRASPE) resolvidas e comentadas alternativa por alternativa (`a`–`e`)** integradas ao algoritmo **SM-2**:

1. **Cap. 01 — Introdução à Economia** (`/teoria/introducao-a-economia` — escassez, bens livres vs. econômicos, sistemas econômicos, fluxo circular e CPP côncava)
2. **Cap. 02 — Demanda, Oferta e Equilíbrio de Mercado** (`/teoria/demanda-oferta-equilibrio` — *coeteris paribus*, efeitos substituição/renda, bens normais/inferiores/Giffen e equilíbrio algébrico)
3. **Cap. 03 — Elasticidades** (`/teoria/elasticidades-teoria` — elasticidade pontual e no arco, razão geométrica `AC/BA`, Receita Total, Lei de Engel e oferta)
4. **Cap. 07 — Estruturas de Mercado** (`/teoria/estruturas-de-mercado-teoria` — subaditividade de custos, concorrência perfeita, monopólio puro/natural, Índice de Lerner, Cournot, Bertrand, Stackelberg e HHI)
5. **Cap. 08 — Bem-Estar e Falhas de Mercado** (`/teoria/falhas-de-mercado-bem-estar` — eficiência produtiva vs. alocativa/Pareto, bens públicos/semipúblicos/comuns/clube, Pigou, Coase, seleção adversa e risco moral)
6. **Cap. 18 — Economia do Setor Público** (`/teoria/economia-setor-publico` — evolução histórica do Estado, funções alocativa/distributiva/estabilizadora de Musgrave, política anticíclica e promoção do desenvolvimento)
7. **Cap. 19 — O Estado Regulador, Agências e Teorias da Regulação** (`/teoria/estado-regulador-teorias-regulacao` — Art. 174/175 CF/88, Lei Geral das Agências 13.848/2019, AIR, Stigler/Peltzman, Teoria da Captura, Agente-Principal e *hold-up*)
8. **Cap. 20 — Modelos Regulatórios** (`/teoria/modelos-regulatorios` — tarifação de monopólio natural *first-best*/*second-best*/Ramsey, Custo do Serviço/TIR e efeito Averch-Johnson, *Price-Cap* `IPCA − X`, *Yardstick Competition*, Demsetz e acesso a redes)

Os demais 12 capítulos estruturados do catálogo geral aparecem em `src/data/theoryCatalog.ts`, e a Home oferece filtro direto para a **Trilha Edital: Economia & Regulação (8 capítulos + 8 laboratórios — 100% disponíveis)**.

## Lições e modelos disponíveis

1. **Escassez, custo de oportunidade e trocas** (`ppf` — Fronteira de Possibilidades de Produção, caso MDIC/Secex 2024)
2. **Oferta e demanda** (`supply-demand` — equilíbrio linear, excedentes e choques, caso café IBGE/CEPEA 2024–2025)
3. **Elasticidades** (`elasticity` — ponto médio/arco, receita total, renda e cruzada, caso ANP 2024)
4. **Excedente e eficiência** (`surplus-efficiency` — eficiência produtiva vs. alocativa, ótimo de Pareto, excedentes e peso morto, caso leilões ACR/ANEEL)
5. **Estruturas de mercado** (`market-structures` — concorrência perfeita, monopólio, Cournot e HHI, caso aviação ANAC e Guia H/CADE)
6. **Falhas de mercado: externalidades, bens públicos e assimetria** (`market-failures` — matriz de bens públicos/semipúblicos, imposto/subsídio de Pigou, Coase e seleção adversa/risco moral, caso Marco do Saneamento/ANA e ANS)
7. **Economia do Setor Público: funções, estabilização e desenvolvimento** (`public-stabilization` — funções de Musgrave, estabilização fiscal/monetária em `DA-OA` e expansão do potencial `Y*` via infraestrutura)
8. **Estado regulador, agências e modelos regulatórios** (`natural-monopoly-regulation` — monopólio natural livre, *First-Best*, TIR c/ Averch-Johnson e *Price-Cap* `IPCA − X`, caso revisões tarifárias ANEEL/ANTT/ANATEL)

## Comandos

```bash
npm install
npm run dev       # servidor local
npm run test      # testes do motor econômico e SM-2 (Vitest)
npm run check     # astro check && tsc --noEmit
npm run build     # build estático em dist/
npm run preview   # pré-visualiza o build estático
```

## Mapeamento pedagógico (por que cada recurso existe)

| Princípio / Técnica | Recurso no Margem |
| :--- | :--- |
| **1. Prática de recuperação** | Etapa *Quiz* (múltipla escolha + pergunta aberta) exibida em tela isolada, ocultando o diagrama e o texto anterior. |
| **2. Repetição espaçada** | Algoritmo **SM-2** (`src/lib/sm2.ts`) que calcula intervalos crescentes de revisão no navegador e salva datas em `localStorage`. |
| **3. Intercalação** | A fila `/revisao` (`src/lib/reviewQueue.ts`) alterna itens de micro e macro, lições diferentes e tipos de cartão (quiz vs. Feynman). |
| **4. Geração / previsão** | Etapa *Previsão* antes de qualquer explicação + portões de previsão inline dentro de passos-chave do diagrama (ex.: choques de demanda e oferta). |
| **5. Exemplos resolvidos com esmaecimento** | Etapa *Exercícios* em 3 níveis progressivos: (1) resolvido completo, (2) lacunas com validação e dicas, (3) exercício livre com resolução. |
| **6. Autoexplicação e interrogação elaborativa** | Caixas *"Por quê?"* / *"O que mudaria se...?"* no painel guia em passos críticos, com anotação salva e explicação-modelo recolhida. |
| **7. Codificação dual** | Gráfico cartesiano SVG animado + atores isométricos com fluxos de dinheiro e bens pareados com texto enxuto. |
| **8. Carga cognitiva baixa** | Um conceito por passo, no máximo 3 frases por passo e complexidade progressiva em 10 etapas separadas. |
| **9. Concreto antes do abstrato** | Cada lição começa em uma situação brasileira cotidiana (ex.: café no supermercado), passa ao diagrama visual e só então revela a equação. |
| **10. Correção de concepções erradas** | Etapa *Equívocos* por lição e biblioteca global `/equivocos`, com marcação explícita de temas contestados entre escolas econômicas. |
| **11. Feedback imediato e explicativo** | Toda alternativa incorreta explica por que está errada (`whyWrong`) e qual raciocínio leva à resposta certa (`reasoning`). |
| **12. Calibração de confiança** | Seletor *Baixa / Média / Alta* antes de revelar respostas; `/progresso` exibe taxa de acerto por faixa e destaca itens **"confiante e errado"**. |
| **ELI5** | Etapa *ELI5* com analogia do dia a dia em até 5 frases + botão **Aprofundar** para a camada técnica. |
| **Técnica Feynman** | Etapa *Feynman* com texto livre + checklist de pontos-chave e erros comuns. O texto é salvo com histórico e reaparece em `/revisao` pedindo reescrita. |

## Como adicionar uma lição

1. **Declare no currículo:** em `src/data/curriculum.ts`, altere `status` de `'coming-soon'` para `'ready'` (e ajuste `stepsCount`, `durationMin` e `subtitle`).
2. **Crie o arquivo MDX:** adicione `src/content/lessons/<slug>.mdx` seguindo o schema de `src/content/config.ts`.
3. **Crie os dados estruturados da lição:** adicione `src/data/lessons/<nome>.ts` implementando `LessonData` (`src/data/lessonTypes.ts`) com as 10 etapas, 8–12 passos, portões de previsão, fading, quiz, caso real brasileiro verificado (com fonte e data) e checklist Feynman.
4. **Registre a lição:** exporte-a em `src/data/lessons/index.ts`. As rotas estáticas `/licao/<slug>` e `/licao/<slug>/<passo>` são geradas automaticamente no build.

## Como adicionar um modelo econômico

1. Crie `src/engine/models/<modelo>.ts` implementando `SimulationModel<Params>` (`src/engine/types.ts`).
2. Registre o modelo no `Map` de `src/engine/index.ts`.
3. Escreva testes unitários em `src/engine/__tests__/<modelo>.test.ts` cobrindo equilíbrios, deslocamentos e casos de borda.
4. Use o `modelId` nas etapas da lição — nenhum código novo de animação é necessário.

## Como adicionar itens de revisão

- Qualquer questão adicionada ao array `quiz` de uma lição (`LessonData['quiz']`) é agendada automaticamente no SM-2 quando o aluno a responde ou conclui a lição.
- O cartão de reescrita Feynman (`feynman-<slug>`) é criado automaticamente (intervalo inicial de 3 dias) quando o aluno salva sua explicação na etapa *Feynman*.
