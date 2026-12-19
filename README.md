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

## 00. Marco Zero — Capítulos Teóricos (Base Vasconcellos)

Camada de fundamentação teórica tipo livro-texto posicionada **antes** dos laboratórios interativos (`/teoria` e `/teoria/<slug>`), com catálogo estruturado nos 16 capítulos de *Economia: Micro e Macro* (Vasconcellos), deduções algébricas, 6 gráficos analíticos em SVG, quadros comparativos e **26 questões clássicas resolvidas e comentadas alternativa por alternativa (`a`–`e`)** integradas ao algoritmo **SM-2**:

1. **Cap. 01 — Introdução à Economia** (`/teoria/introducao-a-economia` — escassez, bens livres vs. econômicos, sistemas econômicos, 5 funções do mercado, fluxo circular real/monetário e CPP côncava/lei dos custos crescentes, 8 questões comentadas)
2. **Cap. 02 — Demanda, Oferta e Equilíbrio de Mercado** (`/teoria/demanda-oferta-equilibrio` — cláusula *coeteris paribus*, efeito substituição + efeito renda, bens normais/inferiores/consumo saciado/Giffen, substitutos na produção, movimento vs. deslocamento e equilíbrio algébrico multivariado, 9 questões comentadas)
3. **Cap. 03 — Elasticidades** (`/teoria/elasticidades-teoria` — elasticidade pontual e no arco, razão geométrica `AC/BA` na reta vs. funções potência isoelásticas, relação analítica com Receita Total, Lei de Engel e oferta linear pela origem, 9 questões comentadas)

Os demais 13 capítulos teóricos (Caps. 04–16: Micro e Macro) já estão estruturados com ementas completas em `src/data/theoryCatalog.ts`.

## Lições e modelos disponíveis

1. **Escassez, custo de oportunidade e trocas** (`ppf` — Fronteira de Possibilidades de Produção, 9 passos, caso MDIC/Secex 2024)
2. **Oferta e demanda** (`supply-demand` — equilíbrio linear, excedentes, escassez/excesso e choques, 10 passos, caso café IBGE/CEPEA 2024–2025)
3. **Elasticidades** (`elasticity` — ponto médio/arco, receita total, renda e cruzada, 10 passos, caso gasolina/etanol/diesel ANP 2024)

As demais 15 lições do currículo aparecem como **Em breve**.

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
