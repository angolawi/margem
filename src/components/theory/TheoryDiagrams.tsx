import type { TheoryDiagramId } from '@/data/theoryTypes';

interface Props {
  diagramId: TheoryDiagramId;
  title: string;
}

export default function TheoryDiagrams({ diagramId, title }: Props) {
  switch (diagramId) {
    case 'circular-flow-dual':
      return <CircularFlowDiagram title={title} />;
    case 'ppf-concave-vs-linear':
      return <PpfConcaveDiagram title={title} />;
    case 'movement-vs-shift':
      return <MovementVsShiftDiagram title={title} />;
    case 'market-disequilibrium-adjustment':
      return <DisequilibriumDiagram title={title} />;
    case 'linear-demand-elasticity-revenue':
      return <LinearElasticityRevenueDiagram title={title} />;
    case 'extreme-and-isoelastic-curves':
      return <ExtremeIsoelasticDiagram title={title} />;
    case 'monopoly-vs-competition-dwl':
      return <MonopolyVsCompetitionDiagram title={title} />;
    case 'oligopoly-cournot-reaction':
      return <OligopolyCournotReactionDiagram title={title} />;
    case 'goods-rivalry-excludability-matrix':
      return <GoodsMatrixDiagram title={title} />;
    case 'pigouvian-tax-externality':
      return <PigouvianExternalityDiagram title={title} />;
    case 'state-evolution-timeline':
      return <StateEvolutionTimelineDiagram title={title} />;
    case 'musgrave-functions-stabilization':
      return <MusgraveFunctionsDiagram title={title} />;
    case 'principal-agent-regulation-chain':
      return <PrincipalAgentChainDiagram title={title} />;
    case 'stigler-capture-equilibrium':
      return <StiglerCaptureDiagram title={title} />;
    case 'natural-monopoly-pricing-regimes':
      return <NaturalMonopolyRegimesDiagram title={title} />;
    case 'price-cap-vs-rate-of-return':
      return <PriceCapVsTirDiagram title={title} />;
  }
}

function CircularFlowDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 680 340"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[360px] select-none"
    >
      <defs>
        <marker id="arr-real" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-demand)" />
        </marker>
        <marker id="arr-money" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-eq)" />
        </marker>
      </defs>

      {/* Top Market: Bens e Serviços */}
      <rect x="215" y="18" width="250" height="56" rx="12" fill="var(--accent-demand-soft)" stroke="var(--accent-demand)" strokeWidth="1.75" />
      <text x="340" y="42" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[11px] font-semibold">
        MERCADO DE BENS E SERVIÇOS
      </text>
      <text x="340" y="60" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[11px]">
        Define “o quê” e “quanto” produzir
      </text>

      {/* Bottom Market: Fatores */}
      <rect x="215" y="252" width="250" height="56" rx="12" fill="var(--accent-supply-soft)" stroke="var(--accent-supply)" strokeWidth="1.75" />
      <text x="340" y="276" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[11px] font-semibold">
        MERCADO DE FATORES DE PRODUÇÃO
      </text>
      <text x="340" y="294" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[11px]">
        Define “para quem” produzir (renda)
      </text>

      {/* Left Pole: Famílias */}
      <rect x="24" y="128" width="150" height="70" rx="14" fill="var(--bg-sheet)" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="99" y="156" textAnchor="middle" fill="var(--text-ink)" className="font-display text-[15px] font-bold">
        Famílias
      </text>
      <text x="99" y="174" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        Consomem bens e detêm
      </text>
      <text x="99" y="188" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        terra, trabalho e capital
      </text>

      {/* Right Pole: Empresas */}
      <rect x="506" y="128" width="150" height="70" rx="14" fill="var(--bg-sheet)" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="581" y="156" textAnchor="middle" fill="var(--text-ink)" className="font-display text-[15px] font-bold">
        Empresas
      </text>
      <text x="581" y="174" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        Decidem “como” produzir
      </text>
      <text x="581" y="188" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        e contratam insumos
      </text>

      {/* INNER LOOP: FLUXO REAL (contínuo, anti-horário: Famílias -> Fatores -> Empresas -> Bens -> Famílias) */}
      <path d="M 118 200 Q 130 258 210 272" fill="none" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#arr-real)" />
      <text x="155" y="232" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">
        Trabalho, terra, capital
      </text>

      <path d="M 470 272 Q 550 258 562 202" fill="none" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#arr-real)" />
      <text x="518" y="232" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">
        Insumos produtivos
      </text>

      <path d="M 562 126 Q 550 68 470 54" fill="none" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#arr-real)" />
      <text x="516" y="96" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">
        Oferta física de bens
      </text>

      <path d="M 210 54 Q 130 68 118 124" fill="none" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#arr-real)" />
      <text x="160" y="96" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">
        Bens e serviços
      </text>

      {/* OUTER LOOP: FLUXO MONETÁRIO (tracejado, horário: Famílias -> Bens -> Empresas -> Fatores -> Famílias) */}
      <path d="M 76 126 Q 76 34 210 34" fill="none" stroke="var(--accent-eq)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr-money)" />
      <text x="115" y="28" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">
        Dispêndio ($ consumo)
      </text>

      <path d="M 470 34 Q 604 34 604 124" fill="none" stroke="var(--accent-eq)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr-money)" />
      <text x="565" y="28" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">
        Receita de vendas ($)
      </text>

      <path d="M 604 200 Q 604 296 470 296" fill="none" stroke="var(--accent-eq)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr-money)" />
      <text x="568" y="314" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">
        Custo de fatores ($)
      </text>

      <path d="M 210 296 Q 76 296 76 202" fill="none" stroke="var(--accent-eq)" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#arr-money)" />
      <text x="122" y="314" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">
        Salários, juros, aluguéis, lucros
      </text>

      {/* Center Legend */}
      <rect x="236" y="142" width="208" height="44" rx="8" fill="var(--bg-panel)" stroke="var(--border-line)" />
      <line x1="248" y1="157" x2="274" y2="157" stroke="var(--accent-demand)" strokeWidth="2.2" />
      <text x="281" y="160" fill="var(--text-ink)" className="font-mono text-[10px]">
        Fluxo Real (bens e fatores)
      </text>
      <line x1="248" y1="173" x2="274" y2="173" stroke="var(--accent-eq)" strokeWidth="2.2" strokeDasharray="4 3" />
      <text x="281" y="176" fill="var(--text-ink)" className="font-mono text-[10px]">
        Fluxo Monetário (moeda $)
      </text>
    </svg>
  );
}

function PpfConcaveDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 640 330"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[350px] select-none"
    >
      {/* Shaded feasible region under concave PPF */}
      <path
        d="M 80 50 Q 290 62 395 160 Q 470 230 490 280 L 80 280 Z"
        fill="var(--accent-demand-soft)"
        opacity="0.65"
      />

      {/* Axes */}
      <line x1="80" y1="28" x2="80" y2="282" stroke="var(--stroke-ink)" strokeWidth="2" />
      <line x1="78" y1="280" x2="565" y2="280" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="72" y="22" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[11px] font-semibold">
        Bem Y (Máquinas)
      </text>
      <text x="562" y="302" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[11px] font-semibold">
        Bem X (Soja)
      </text>
      <text x="68" y="294" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[10px]">
        0
      </text>

      {/* Dashed linear PPF for comparison */}
      <line
        x1="80"
        y1="50"
        x2="490"
        y2="280"
        stroke="var(--text-muted)"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />
      <text x="242" y="182" fill="var(--text-muted)" className="font-mono text-[9.5px]">
        Reta: custos constantes
      </text>

      {/* Concave PPF curve */}
      <path
        d="M 80 50 Q 290 62 395 160 Q 470 230 490 280"
        fill="none"
        stroke="var(--accent-demand)"
        strokeWidth="3"
      />

      {/* Step sacrifice triangles illustrating increasing opportunity cost */}
      <path
        d="M 225 78 L 325 78 L 325 112"
        fill="none"
        stroke="var(--accent-supply)"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <text x="332" y="99" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-semibold">
        ΔY₁ pequeno
      </text>

      <path
        d="M 325 112 L 425 112 L 425 194"
        fill="none"
        stroke="var(--accent-supply)"
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      <text x="432" y="158" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-semibold">
        ΔY₂ maior (mesmo ΔX!)
      </text>

      {/* Efficient points A, B, C */}
      {[
        { x: 225, y: 78, label: 'A (pleno emprego)' },
        { x: 325, y: 112, label: 'B' },
        { x: 425, y: 194, label: 'C' },
      ].map((pt) => (
        <g key={pt.label}>
          <circle cx={pt.x} cy={pt.y} r="5.5" fill="var(--accent-eq)" stroke="var(--bg-sheet)" strokeWidth="2" />
          <text x={pt.x + 8} y={pt.y - 8} fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">
            {pt.label}
          </text>
        </g>
      ))}

      {/* Idle point D */}
      <circle cx="195" cy="215" r="5.5" fill="var(--accent-warn)" stroke="var(--bg-sheet)" strokeWidth="2" />
      <text x="135" y="236" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">
        D (ociosidade: CO = 0 p/ expandir)
      </text>
      <line x1="202" y1="210" x2="290" y2="145" stroke="var(--accent-warn)" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Unattainable point E */}
      <circle cx="455" cy="74" r="5.5" fill="var(--accent-danger)" stroke="var(--bg-sheet)" strokeWidth="2" />
      <text x="466" y="72" fill="var(--accent-danger)" className="font-mono text-[10.5px] font-bold">
        E (inatingível hoje)
      </text>
      <text x="466" y="86" fill="var(--text-muted)" className="font-mono text-[9.5px]">
        Exige +fatores ou tecnologia
      </text>
    </svg>
  );
}

function MovementVsShiftDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 660 290"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[320px] select-none"
    >
      <defs>
        <marker id="arr-move" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-eq)" />
        </marker>
        <marker id="arr-shift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-supply)" />
        </marker>
      </defs>

      {/* PANEL 1: Movement along curve */}
      <rect x="14" y="14" width="304" height="262" rx="12" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="166" y="36" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">
        1. VARIAÇÃO NA QUANTIDADE DEMANDADA
      </text>
      <text x="166" y="51" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        Causa única: mudou o próprio preço Pₓ
      </text>

      <line x1="56" y1="68" x2="56" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <line x1="56" y1="242" x2="292" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <text x="46" y="76" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">Pₓ</text>
      <text x="290" y="258" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">Qₓ</text>

      {/* Single Demand line */}
      <line x1="80" y1="88" x2="266" y2="224" stroke="var(--accent-demand)" strokeWidth="2.8" />
      <text x="272" y="226" fill="var(--accent-demand)" className="font-mono text-[11px] font-bold">D₀</text>

      {/* Points A -> B */}
      <line x1="56" y1="122" x2="126" y2="122" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <line x1="126" y1="122" x2="126" y2="242" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <text x="50" y="125" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">Pₐ</text>
      <text x="126" y="256" textAnchor="middle" fill="var(--text-muted)" className="font-mono text-[9.5px]">Qₐ</text>

      <line x1="56" y1="180" x2="206" y2="180" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <line x1="206" y1="180" x2="206" y2="242" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <text x="50" y="183" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">Pᵦ</text>
      <text x="206" y="256" textAnchor="middle" fill="var(--text-muted)" className="font-mono text-[9.5px]">Qᵦ</text>

      <path d="M 136 120 L 198 166" fill="none" stroke="var(--accent-eq)" strokeWidth="2.2" markerEnd="url(#arr-move)" />
      <circle cx="126" cy="122" r="4.8" fill="var(--accent-demand)" />
      <text x="132" y="114" fill="var(--text-ink)" className="font-mono text-[10px] font-bold">A</text>
      <circle cx="206" cy="180" r="4.8" fill="var(--accent-eq)" />
      <text x="214" y="176" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">B</text>

      {/* PANEL 2: Shift of entire curve */}
      <rect x="342" y="14" width="304" height="262" rx="12" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="494" y="36" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">
        2. VARIAÇÃO NA DEMANDA (PROCURA)
      </text>
      <text x="494" y="51" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">
        Causas exógenas: Renda, Pᵧ, gostos (Pₓ fixo)
      </text>

      <line x1="384" y1="68" x2="384" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <line x1="384" y1="242" x2="620" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <text x="374" y="76" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">Pₓ</text>
      <text x="618" y="258" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">Qₓ</text>

      {/* D0 dashed & D1 solid */}
      <line x1="402" y1="96" x2="554" y2="224" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="558" y="226" fill="var(--text-muted)" className="font-mono text-[10.5px]">D₀</text>

      <line x1="458" y1="84" x2="612" y2="214" stroke="var(--accent-demand)" strokeWidth="2.8" />
      <text x="616" y="216" fill="var(--accent-demand)" className="font-mono text-[11px] font-bold">D₁</text>

      {/* Horizontal constant price P̄ */}
      <line x1="384" y1="154" x2="541" y2="154" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <text x="378" y="157" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">P̄</text>

      <path d="M 476 154 L 533 154" fill="none" stroke="var(--accent-supply)" strokeWidth="2.2" markerEnd="url(#arr-shift)" />
      <circle cx="471" cy="154" r="4.5" fill="var(--text-muted)" />
      <circle cx="541" cy="154" r="4.8" fill="var(--accent-supply)" />
      <text x="510" y="145" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-bold">
        D₀ → D₁
      </text>
    </svg>
  );
}

function DisequilibriumDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 640 320"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[340px] select-none"
    >
      {/* Axes */}
      <line x1="84" y1="26" x2="84" y2="276" stroke="var(--stroke-ink)" strokeWidth="2" />
      <line x1="82" y1="276" x2="560" y2="276" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="74" y="24" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[11px] font-semibold">
        Preço (P)
      </text>
      <text x="558" y="298" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[11px] font-semibold">
        Quantidade (Q)
      </text>

      {/* Demand and Supply */}
      <line x1="120" y1="54" x2="490" y2="254" stroke="var(--accent-demand)" strokeWidth="3" />
      <text x="498" y="258" fill="var(--accent-demand)" className="font-mono text-[11.5px] font-bold">D (Procura)</text>

      <line x1="120" y1="254" x2="490" y2="54" stroke="var(--accent-supply)" strokeWidth="3" />
      <text x="498" y="58" fill="var(--accent-supply)" className="font-mono text-[11.5px] font-bold">S (Oferta)</text>

      {/* Excess Supply Band at P1 (y = 95) */}
      <line x1="84" y1="95" x2="414" y2="95" stroke="var(--accent-warn)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="196" y="83" width="218" height="24" rx="6" fill="var(--accent-warn-soft)" stroke="var(--accent-warn-line)" />
      <text x="305" y="99" textAnchor="middle" fill="var(--accent-warn)" className="font-mono text-[10px] font-bold">
        Excesso de Oferta (Qs &gt; Qd) ↓ P cai
      </text>
      <text x="76" y="99" textAnchor="end" fill="var(--accent-warn)" className="font-mono text-[10px] font-bold">P&apos;</text>

      {/* Equilibrium E (x = 305, y = 154) */}
      <line x1="84" y1="154" x2="305" y2="154" stroke="var(--accent-eq)" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="305" y1="154" x2="305" y2="276" stroke="var(--accent-eq)" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="305" cy="154" r="6" fill="var(--accent-eq)" stroke="var(--bg-sheet)" strokeWidth="2" />
      <text x="315" y="150" fill="var(--accent-eq)" className="font-mono text-[11px] font-bold">E (P*, Q*)</text>
      <text x="76" y="158" textAnchor="end" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">P*</text>
      <text x="305" y="294" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">Q*</text>

      {/* Excess Demand Band at P2 (y = 213) */}
      <line x1="84" y1="213" x2="414" y2="213" stroke="var(--accent-danger)" strokeWidth="1.6" strokeDasharray="4 3" />
      <rect x="196" y="201" width="218" height="24" rx="6" fill="var(--accent-danger-soft)" stroke="var(--accent-danger-line)" />
      <text x="305" y="217" textAnchor="middle" fill="var(--accent-danger)" className="font-mono text-[10px] font-bold">
        Excesso de Demanda (Qd &gt; Qs) ↑ P sobe
      </text>
      <text x="76" y="217" textAnchor="end" fill="var(--accent-danger)" className="font-mono text-[10px] font-bold">P&apos;&apos;</text>
    </svg>
  );
}

function LinearElasticityRevenueDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[440px] select-none"
    >
      {/* Vertical alignment guide from midpoint A (x=290) down to RT max */}
      <line
        x1="290"
        y1="115"
        x2="290"
        y2="386"
        stroke="var(--accent-eq)"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />

      {/* TOP CHART: Linear Demand BC */}
      <line x1="90" y1="24" x2="90" y2="198" stroke="var(--stroke-ink)" strokeWidth="2" />
      <line x1="88" y1="196" x2="540" y2="196" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="80" y="24" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10.5px] font-semibold">
        Preço (P)
      </text>
      <text x="538" y="212" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[10px]">
        Quantidade (Q)
      </text>

      {/* Demand segment B(90, 34) to C(490, 196); midpoint A(290, 115) */}
      <line x1="90" y1="34" x2="290" y2="115" stroke="var(--accent-demand)" strokeWidth="3.2" />
      <line x1="290" y1="115" x2="490" y2="196" stroke="var(--accent-supply)" strokeWidth="3.2" />

      {/* Points B, A, C */}
      <circle cx="90" cy="34" r="5" fill="var(--accent-demand)" />
      <text x="100" y="34" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">
        B (|Epp| → ∞)
      </text>

      <circle cx="290" cy="115" r="6" fill="var(--accent-eq)" stroke="var(--bg-sheet)" strokeWidth="2" />
      <text x="300" y="108" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">
        A · Ponto Médio (|Epp| = 1)
      </text>
      <line x1="90" y1="115" x2="290" y2="115" stroke="var(--border-line-strong)" strokeDasharray="3 3" />
      <text x="82" y="118" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">Pₘ</text>

      <circle cx="490" cy="196" r="5" fill="var(--accent-supply)" />
      <text x="488" y="184" textAnchor="end" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">
        C (|Epp| = 0)
      </text>

      {/* Labels for segments BA and AC */}
      <text x="195" y="68" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">
        Trecho Elástico: AC &gt; BA (|Epp| &gt; 1)
      </text>
      <text x="382" y="148" fill="var(--accent-supply)" className="font-mono text-[10px] font-semibold">
        Trecho Inelástico: AC &lt; BA (|Epp| &lt; 1)
      </text>

      {/* BOTTOM CHART: Total Revenue Parabola */}
      <line x1="90" y1="238" x2="90" y2="388" stroke="var(--stroke-ink)" strokeWidth="2" />
      <line x1="88" y1="386" x2="540" y2="386" stroke="var(--stroke-ink)" strokeWidth="2" />
      <text x="80" y="244" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10.5px] font-semibold">
        RT = P·Q
      </text>
      <text x="538" y="404" textAnchor="end" fill="var(--text-ink)" className="font-mono text-[10.5px] font-semibold">
        Quantidade (Q)
      </text>

      {/* Shaded area under RT parabola */}
      <path d="M 90 386 Q 290 146 490 386 Z" fill="var(--accent-eq-soft)" opacity="0.55" />
      <path d="M 90 386 Q 290 146 490 386" fill="none" stroke="var(--accent-eq)" strokeWidth="3" />

      {/* Peak at (290, 266) */}
      <circle cx="290" cy="266" r="6" fill="var(--accent-eq)" stroke="var(--bg-sheet)" strokeWidth="2" />
      <text x="290" y="252" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">
        RT máxima (onde |Epp| = 1)
      </text>
      <text x="175" y="346" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[9.5px] font-semibold">
        P cai ⇒ RT sobe
      </text>
      <text x="405" y="346" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-semibold">
        P cai ⇒ RT cai
      </text>
      <text x="290" y="404" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">
        Qₘ
      </text>
    </svg>
  );
}

function ExtremeIsoelasticDiagram({ title }: { title: string }) {
  return (
    <svg
      viewBox="0 0 675 245"
      role="img"
      aria-label={title}
      className="w-full h-auto max-h-[270px] select-none"
    >
      {/* Card 1: Perfectly Inelastic */}
      <rect x="10" y="10" width="208" height="225" rx="10" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="114" y="30" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[10px] font-bold">
        |Epp| = 0 (ANELÁSTICA)
      </text>
      <text x="114" y="44" textAnchor="middle" fill="var(--text-muted)" className="text-[10px]">
        Paralela ao eixo dos preços
      </text>
      <line x1="46" y1="60" x2="46" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />
      <line x1="46" y1="202" x2="194" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />
      <line x1="120" y1="68" x2="120" y2="202" stroke="var(--accent-supply)" strokeWidth="3" />
      <text x="120" y="217" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-bold">Q fixo</text>
      <text x="38" y="68" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">P</text>

      {/* Card 2: Perfectly Elastic */}
      <rect x="233" y="10" width="208" height="225" rx="10" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="337" y="30" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10px] font-bold">
        |Epp| → ∞ (INFINITA)
      </text>
      <text x="337" y="44" textAnchor="middle" fill="var(--text-muted)" className="text-[10px]">
        Firma em concorrência perfeita
      </text>
      <line x1="269" y1="60" x2="269" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />
      <line x1="269" y1="202" x2="417" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />
      <line x1="269" y1="130" x2="408" y2="130" stroke="var(--accent-demand)" strokeWidth="3" />
      <text x="262" y="133" textAnchor="end" fill="var(--accent-demand)" className="font-mono text-[9.5px] font-bold">P*</text>
      <text x="414" y="217" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[9.5px]">Q</text>

      {/* Card 3: Unit Isoelastic Hyperbola */}
      <rect x="456" y="10" width="208" height="225" rx="10" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="560" y="30" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">
        Q = a / P (|Epp| = 1 SEMPRE)
      </text>
      <text x="560" y="44" textAnchor="middle" fill="var(--text-muted)" className="text-[10px]">
        Hipérbole: gasto P·Q constante
      </text>
      <line x1="492" y1="60" x2="492" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />
      <line x1="492" y1="202" x2="642" y2="202" stroke="var(--stroke-ink)" strokeWidth="1.6" />

      {/* Equal area expenditure rectangles */}
      <rect x="492" y="96" width="38" height="106" fill="var(--accent-eq-soft)" opacity="0.7" stroke="var(--accent-eq-line)" strokeDasharray="3 2" />
      <rect x="492" y="164" width="106" height="38" fill="var(--accent-demand-soft)" opacity="0.6" stroke="var(--accent-demand-line)" strokeDasharray="3 2" />

      {/* Hyperbola curve passing through (530, 96) and (598, 164) */}
      <path d="M 512 68 Q 532 152 634 176" fill="none" stroke="var(--accent-eq)" strokeWidth="2.8" />
      <circle cx="530" cy="98" r="4" fill="var(--accent-eq)" />
      <circle cx="598" cy="164" r="4" fill="var(--accent-eq)" />
      <text x="566" y="218" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[9.5px] font-semibold">
        P₁·Q₁ = P₂·Q₂ = a
      </text>
    </svg>
  );
}

function MonopolyVsCompetitionDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 660 280" role="img" aria-label={title} className="w-full h-auto max-h-[300px] select-none">
      <line x1="70" y1="24" x2="70" y2="236" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <line x1="70" y1="236" x2="610" y2="236" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <text x="56" y="34" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[11px]">P</text>
      <text x="612" y="252" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[11px]">Q</text>

      {/* CS under monopoly */}
      <polygon points="70,40 70,118 265,118" fill="var(--accent-demand)" opacity="0.16" />
      {/* Monopoly profit / markup */}
      <rect x="70" y="118" width="195" height="78" fill="var(--accent-supply)" opacity="0.16" />
      {/* Deadweight loss triangle */}
      <polygon points="265,118 460,196 265,196" fill="var(--accent-danger)" opacity="0.22" />

      {/* CMg horizontal */}
      <line x1="70" y1="196" x2="575" y2="196" stroke="var(--accent-supply)" strokeWidth="2.8" />
      <text x="580" y="200" fill="var(--accent-supply)" className="font-mono text-[11px] font-bold">CMg = CMe</text>

      {/* Demand D */}
      <line x1="70" y1="40" x2="560" y2="236" stroke="var(--accent-demand)" strokeWidth="2.8" />
      <text x="540" y="220" fill="var(--accent-demand)" className="font-mono text-[11px] font-bold">D (P = RM)</text>

      {/* RMg (twice slope) */}
      <line x1="70" y1="40" x2="315" y2="236" stroke="var(--text-muted)" strokeWidth="2.2" strokeDasharray="6 4" />
      <text x="292" y="226" fill="var(--text-muted)" className="font-mono text-[10.5px] font-semibold">RMg</text>

      {/* Guides */}
      <line x1="265" y1="118" x2="265" y2="236" stroke="var(--text-muted)" strokeDasharray="4 3" />
      <line x1="460" y1="196" x2="460" y2="236" stroke="var(--text-muted)" strokeDasharray="4 3" />
      <line x1="70" y1="118" x2="265" y2="118" stroke="var(--text-muted)" strokeDasharray="4 3" />

      <circle cx="265" cy="196" r="4.5" fill="var(--text-muted)" />
      <circle cx="265" cy="118" r="5.5" fill="var(--accent-warn)" />
      <circle cx="460" cy="196" r="5.5" fill="var(--accent-eq)" />

      <text x="62" y="122" textAnchor="end" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">Pm</text>
      <text x="62" y="200" textAnchor="end" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">Pcp</text>
      <text x="265" y="252" textAnchor="middle" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">Qm</text>
      <text x="460" y="252" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">Qcp</text>

      <text x="145" y="96" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">EC</text>
      <text x="168" y="160" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">Lucro Monopólio (Lerner)</text>
      <text x="332" y="176" textAnchor="middle" fill="var(--accent-danger)" className="font-mono text-[10.5px] font-bold">Peso Morto</text>
      <text x="465" y="182" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">Ecp (P = CMg)</text>
      <text x="275" y="110" fill="var(--accent-warn)" className="font-mono text-[10px] font-semibold">Em (RMg = CMg)</text>
    </svg>
  );
}

function OligopolyCournotReactionDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 660 270" role="img" aria-label={title} className="w-full h-auto max-h-[290px] select-none">
      {/* Left plot: Cournot Reaction Functions */}
      <line x1="64" y1="24" x2="64" y2="232" stroke="var(--stroke-ink)" strokeWidth="1.7" />
      <line x1="64" y1="232" x2="310" y2="232" stroke="var(--stroke-ink)" strokeWidth="1.7" />
      <text x="52" y="34" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[10.5px]">q₂</text>
      <text x="308" y="248" textAnchor="end" fill="var(--text-muted)" className="font-mono text-[10.5px]">q₁</text>

      {/* R1(q2): from q2_max(64,52) to q1_monop(172,232) */}
      <line x1="64" y1="48" x2="184" y2="232" stroke="var(--accent-demand)" strokeWidth="2.7" />
      <text x="190" y="224" fill="var(--accent-demand)" className="font-mono text-[10px] font-bold">R₁(q₂)</text>

      {/* R2(q1): from q2_monop(64,112) to q1_max(264,232) */}
      <line x1="64" y1="112" x2="268" y2="232" stroke="var(--accent-supply)" strokeWidth="2.7" />
      <text x="245" y="212" fill="var(--accent-supply)" className="font-mono text-[10px] font-bold">R₂(q₁)</text>

      {/* Cournot Nash intersection at ~(134, 154) and Cartel line */}
      <line x1="64" y1="120" x2="176" y2="232" stroke="var(--accent-warn)" strokeDasharray="4 3" strokeWidth="1.6" />
      <circle cx="120" cy="176" r="4.5" fill="var(--accent-warn)" />
      <text x="95" y="192" fill="var(--accent-warn)" className="font-mono text-[9.5px] font-semibold">Cartel</text>

      <circle cx="136" cy="155" r="5.5" fill="var(--accent-eq)" />
      <text x="146" y="150" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">Cournot-Nash</text>

      {/* Right panel: Output Spectrum */}
      <rect x="348" y="28" width="292" height="206" rx="12" fill="var(--bg-sheet)" stroke="var(--border-line)" />
      <text x="494" y="52" textAnchor="middle" fill="var(--text-ink)" className="font-mono text-[10.5px] font-bold">
        ESPECTRO DE PRODUÇÃO E PREÇO
      </text>
      <text x="366" y="82" fill="var(--accent-danger)" className="font-mono text-[10px] font-bold">1. Monopólio / Cartel</text>
      <text x="366" y="97" fill="var(--text-muted)" className="text-[10.5px]">Menor Q (1/2 Qcp) · Maior P e Peso Morto</text>

      <text x="366" y="125" fill="var(--accent-warn)" className="font-mono text-[10px] font-bold">2. Cournot (Quantidades)</text>
      <text x="366" y="140" fill="var(--text-muted)" className="text-[10.5px]">Q = [N/(N+1)]·Qcp · Converge c/ mais firmas</text>

      <text x="366" y="168" fill="var(--accent-demand)" className="font-mono text-[10px] font-bold">3. Stackelberg (Líder-Seguidor)</text>
      <text x="366" y="183" fill="var(--text-muted)" className="text-[10.5px]">Q total (3/4 Qcp) &gt; Cournot (2/3 Qcp)</text>

      <text x="366" y="210" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">4. Bertrand Homogêneo / Concorrência</text>
      <text x="366" y="224" fill="var(--text-muted)" className="text-[10.5px]">P = CMg · Q = Qcp · Peso Morto = 0</text>
    </svg>
  );
}

function GoodsMatrixDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 660 270" role="img" aria-label={title} className="w-full h-auto max-h-[290px] select-none">
      <text x="235" y="24" textAnchor="middle" fill="var(--text-ink)" className="font-mono text-[11px] font-bold">RIVAL NO CONSUMO</text>
      <text x="505" y="24" textAnchor="middle" fill="var(--text-ink)" className="font-mono text-[11px] font-bold">NÃO-RIVAL (CMg = 0)</text>

      <text x="48" y="102" textAnchor="middle" fill="var(--text-ink)" className="font-mono text-[10.5px] font-bold" transform="rotate(-90, 48, 102)">EXCLUDENTE</text>
      <text x="48" y="206" textAnchor="middle" fill="var(--text-ink)" className="font-mono text-[10.5px] font-bold" transform="rotate(-90, 48, 206)">NÃO-EXCLUDENTE</text>

      {/* Cell 1: Private */}
      <rect x="96" y="38" width="265" height="98" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-eq)" strokeWidth="1.6" />
      <text x="112" y="62" fill="var(--accent-eq)" className="font-mono text-[11px] font-bold">BENS PRIVADOS PUROS</text>
      <text x="112" y="82" fill="var(--text-ink-soft)" className="text-[11px]">Alimentos, roupas, combustível.</text>
      <text x="112" y="100" fill="var(--text-muted)" className="text-[10.5px]">Mercado aloca eficientemente via preços.</text>
      <text x="112" y="120" fill="var(--accent-demand)" className="font-mono text-[10px] font-semibold">+ Semipúblicos/Meritórios: vacina, escola</text>

      {/* Cell 2: Club / Natural Monopoly */}
      <rect x="375" y="38" width="265" height="98" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-warn)" strokeWidth="1.6" />
      <text x="391" y="62" fill="var(--accent-warn)" className="font-mono text-[11px] font-bold">BENS DE CLUBE / MONOP. ARTIFICIAL</text>
      <text x="391" y="82" fill="var(--text-ink-soft)" className="text-[11px]">Streaming, TV paga, rodovia pedagiada sem fila.</text>
      <text x="391" y="102" fill="var(--text-muted)" className="text-[10.5px]">Exclusão por preço gera subconsumo se P &gt; 0.</text>

      {/* Cell 3: Common Resources */}
      <rect x="96" y="148" width="265" height="102" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-supply)" strokeWidth="1.6" />
      <text x="112" y="172" fill="var(--accent-supply)" className="font-mono text-[11px] font-bold">RECURSOS COMUNS</text>
      <text x="112" y="192" fill="var(--text-ink-soft)" className="text-[11px]">Cardumes no oceano, aquíferos, via congestionada.</text>
      <text x="112" y="212" fill="var(--accent-danger)" className="text-[10.5px] font-semibold">Falha: Tragédia dos Comuns (sobreuso).</text>
      <text x="112" y="232" fill="var(--text-muted)" className="text-[10px]">Solução: cotas, outorga (ANA), pedágio urbano.</text>

      {/* Cell 4: Pure Public Goods */}
      <rect x="375" y="148" width="265" height="102" rx="12" fill="var(--accent-demand-soft)" stroke="var(--accent-demand)" strokeWidth="1.8" />
      <text x="391" y="172" fill="var(--accent-demand)" className="font-mono text-[11px] font-bold">BENS PÚBLICOS PUROS</text>
      <text x="391" y="192" fill="var(--text-ink-soft)" className="text-[11px]">Defesa nacional, iluminação pública, farol.</text>
      <text x="391" y="212" fill="var(--accent-danger)" className="text-[10.5px] font-semibold">Falha: Carona (free-rider) → subprovisão.</text>
      <text x="391" y="232" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">Ótimo de Samuelson: ∑ BMgᵢ = CMg</text>
    </svg>
  );
}

function PigouvianExternalityDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 660 275" role="img" aria-label={title} className="w-full h-auto max-h-[295px] select-none">
      <line x1="70" y1="22" x2="70" y2="232" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <line x1="70" y1="232" x2="600" y2="232" stroke="var(--stroke-ink)" strokeWidth="1.8" />

      {/* DWL triangle between Q* (270) and Qm (365) */}
      <polygon points="270,126 365,78 365,174" fill="var(--accent-danger)" opacity="0.22" />

      {/* Demand = BMg */}
      <line x1="90" y1="36" x2="520" y2="224" stroke="var(--accent-demand)" strokeWidth="2.8" />
      <text x="526" y="224" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">D = BMg</text>

      {/* CMg privado */}
      <line x1="90" y1="220" x2="510" y2="112" stroke="var(--accent-supply)" strokeWidth="2.6" />
      <text x="516" y="114" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">CMg privado</text>

      {/* CMg social = CMg priv + dano externo */}
      <line x1="90" y1="172" x2="510" y2="64" stroke="var(--accent-warn)" strokeWidth="2.8" strokeDasharray="6 4" />
      <text x="516" y="66" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">CMg social (+Pigou t*)</text>

      {/* Optimal and Market points */}
      <line x1="270" y1="126" x2="270" y2="232" stroke="var(--accent-eq)" strokeDasharray="4 3" />
      <line x1="365" y1="78" x2="365" y2="232" stroke="var(--accent-danger)" strokeDasharray="4 3" />

      <circle cx="270" cy="126" r="5.5" fill="var(--accent-eq)" />
      <circle cx="365" cy="150" r="5.5" fill="var(--accent-danger)" />

      <text x="270" y="250" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">Q* (Social)</text>
      <text x="365" y="250" textAnchor="middle" fill="var(--accent-danger)" className="font-mono text-[10.5px] font-bold">Qm (Privado)</text>
      <text x="392" y="122" fill="var(--accent-danger)" className="font-mono text-[10.5px] font-bold">Peso Morto</text>
      <text x="210" y="116" textAnchor="end" fill="var(--accent-eq)" className="font-mono text-[10px] font-semibold">Imposto t* = Dano Marginal</text>
    </svg>
  );
}

function StateEvolutionTimelineDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 680 225" role="img" aria-label={title} className="w-full h-auto max-h-[245px] select-none">
      <line x1="30" y1="112" x2="650" y2="112" stroke="var(--border-line)" strokeWidth="3" />

      {[
        {
          x: 20,
          title: '1. ESTADO LIBERAL',
          era: 'Séc. XVIII–1929',
          desc1: 'Estado mínimo (gendarme)',
          desc2: 'Defesa, justiça e contratos',
          color: 'var(--text-muted)',
        },
        {
          x: 182,
          title: '2. WELFARE / PRODUTOR',
          era: '1930–Anos 1970',
          desc1: 'Keynes + Bem-Estar Social',
          desc2: 'Estatais e desenvolvimentismo',
          color: 'var(--accent-demand)',
        },
        {
          x: 344,
          title: '3. CRISE FISCAL',
          era: 'Anos 1970–1980',
          desc1: 'Estagflação e dívida pública',
          desc2: 'Esgotamento do Estado empresário',
          color: 'var(--accent-danger)',
        },
        {
          x: 506,
          title: '4. ESTADO REGULADOR',
          era: 'Anos 1990–Hoje',
          desc1: 'Concessões, PND e PDRAE',
          desc2: 'Agências independentes e AIR',
          color: 'var(--accent-eq)',
        },
      ].map((step, i) => (
        <g key={i}>
          <rect x={step.x} y="26" width="152" height="172" rx="12" fill="var(--bg-sheet)" stroke={step.color} strokeWidth="1.7" />
          <text x={step.x + 76} y="50" textAnchor="middle" fill={step.color} className="font-mono text-[9.5px] font-bold">
            {step.title}
          </text>
          <text x={step.x + 76} y="68" textAnchor="middle" fill="var(--text-muted)" className="font-mono text-[9.5px]">
            {step.era}
          </text>
          <line x1={step.x + 16} y1="82" x2={step.x + 136} y2="82" stroke="var(--border-line)" />
          <text x={step.x + 76} y="114" textAnchor="middle" fill="var(--text-ink)" className="text-[10.5px] font-medium">
            {step.desc1}
          </text>
          <text x={step.x + 76} y="136" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[10px]">
            {step.desc2}
          </text>
        </g>
      ))}
    </svg>
  );
}

function MusgraveFunctionsDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 675 245" role="img" aria-label={title} className="w-full h-auto max-h-[265px] select-none">
      {/* Pillar 1: Alocativa */}
      <rect x="14" y="18" width="206" height="210" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-demand)" strokeWidth="1.7" />
      <text x="117" y="44" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[11px] font-bold">
        1. FUNÇÃO ALOCATIVA
      </text>
      <text x="117" y="64" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">Eficiência microeconômica</text>
      <text x="28" y="94" fill="var(--text-ink-soft)" className="text-[10.5px]">• Bens públicos puros</text>
      <text x="28" y="116" fill="var(--text-ink-soft)" className="text-[10.5px]">• Bens semipúblicos/meritórios</text>
      <text x="28" y="138" fill="var(--text-ink-soft)" className="text-[10.5px]">• Correção de externalidades</text>
      <text x="28" y="160" fill="var(--text-ink-soft)" className="text-[10.5px]">• Regulação de monopólios</text>
      <text x="28" y="198" fill="var(--accent-demand)" className="font-mono text-[9.5px] font-semibold">Ex.: SUS, defesa, ANEEL</text>

      {/* Pillar 2: Distributiva */}
      <rect x="234" y="18" width="206" height="210" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-supply)" strokeWidth="1.7" />
      <text x="337" y="44" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[11px] font-bold">
        2. FUNÇÃO DISTRIBUTIVA
      </text>
      <text x="337" y="64" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">Equidade e justiça social</text>
      <text x="248" y="94" fill="var(--text-ink-soft)" className="text-[10.5px]">• Tributação progressiva (IR)</text>
      <text x="248" y="116" fill="var(--text-ink-soft)" className="text-[10.5px]">• Transferências diretas</text>
      <text x="248" y="138" fill="var(--text-ink-soft)" className="text-[10.5px]">• Subsídios focalizados</text>
      <text x="248" y="160" fill="var(--text-ink-soft)" className="text-[10.5px]">• Trade-off eficiência × equidade</text>
      <text x="248" y="198" fill="var(--accent-supply)" className="font-mono text-[9.5px] font-semibold">Ex.: Bolsa Família, Tarifa Social</text>

      {/* Pillar 3: Estabilizadora */}
      <rect x="454" y="18" width="206" height="210" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-eq)" strokeWidth="1.7" />
      <text x="557" y="44" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[11px] font-bold">
        3. FUNÇÃO ESTABILIZADORA
      </text>
      <text x="557" y="64" textAnchor="middle" fill="var(--text-muted)" className="text-[10.5px]">Equilíbrio macroeconômico</text>
      <text x="468" y="94" fill="var(--text-ink-soft)" className="text-[10.5px]">• Alto nível de emprego (Y = Y*)</text>
      <text x="468" y="116" fill="var(--text-ink-soft)" className="text-[10.5px]">• Estabilidade de preços (IPCA)</text>
      <text x="468" y="138" fill="var(--text-ink-soft)" className="text-[10.5px]">• Política fiscal e monetária</text>
      <text x="468" y="160" fill="var(--text-ink-soft)" className="text-[10.5px]">• Crescimento sustentável</text>
      <text x="468" y="198" fill="var(--accent-eq)" className="font-mono text-[9.5px] font-semibold">Ex.: Copom/Selic, anticíclica</text>
    </svg>
  );
}

function PrincipalAgentChainDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 680 240" role="img" aria-label={title} className="w-full h-auto max-h-[260px] select-none">
      <defs>
        <marker id="pa-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent-demand)" />
        </marker>
      </defs>

      {/* Node 1: Citizens / Congress */}
      <rect x="18" y="44" width="180" height="94" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-demand)" strokeWidth="1.8" />
      <text x="108" y="70" textAnchor="middle" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">ELEITORES / CONGRESSO</text>
      <text x="108" y="90" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[10.5px]">Principal Primário</text>
      <text x="108" y="112" textAnchor="middle" fill="var(--text-muted)" className="text-[9.5px]">Delega p/ evitar ciclo eleitoral</text>

      {/* Node 2: Regulatory Agency */}
      <rect x="250" y="44" width="180" height="94" rx="12" fill="var(--accent-eq-soft)" stroke="var(--accent-eq)" strokeWidth="1.8" />
      <text x="340" y="70" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">AGÊNCIA REGULADORA</text>
      <text x="340" y="90" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[10.5px]">Agente 1 / Principal 2</text>
      <text x="340" y="112" textAnchor="middle" fill="var(--text-muted)" className="text-[9.5px]">Mandato fixo · Quarentena · AIR</text>

      {/* Node 3: Regulated Firm */}
      <rect x="482" y="44" width="180" height="94" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-supply)" strokeWidth="1.8" />
      <text x="572" y="70" textAnchor="middle" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">CONCESSIONÁRIA</text>
      <text x="572" y="90" textAnchor="middle" fill="var(--text-ink-soft)" className="text-[10.5px]">Agente Regulado</text>
      <text x="572" y="112" textAnchor="middle" fill="var(--text-muted)" className="text-[9.5px]">Conhece seu custo real θ e esforço e</text>

      {/* Arrows */}
      <line x1="202" y1="90" x2="244" y2="90" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#pa-arr)" />
      <line x1="434" y1="90" x2="476" y2="90" stroke="var(--accent-demand)" strokeWidth="2" markerEnd="url(#pa-arr)" />

      {/* Bottom informational asymmetry boxes */}
      <rect x="34" y="158" width="286" height="62" rx="10" fill="var(--bg-sheet)" stroke="var(--accent-warn)" strokeDasharray="4 3" />
      <text x="177" y="180" textAnchor="middle" fill="var(--accent-warn)" className="font-mono text-[10px] font-bold">RISCO POLÍTICO: HOLD-UP &amp; CAPTURA</text>
      <text x="177" y="200" textAnchor="middle" fill="var(--text-muted)" className="text-[10px]">Oportunismo tarifário vs. lobby de grupos organizados</text>

      <rect x="356" y="158" width="292" height="62" rx="10" fill="var(--bg-sheet)" stroke="var(--accent-danger)" strokeDasharray="4 3" />
      <text x="502" y="180" textAnchor="middle" fill="var(--accent-danger)" className="font-mono text-[10px] font-bold">ASSIMETRIA: SELEÇÃO ADVERSA + RISCO MORAL</text>
      <text x="502" y="200" textAnchor="middle" fill="var(--text-muted)" className="text-[10px]">Trade-off Laffont-Tirole: renda informacional × eficiência</text>
    </svg>
  );
}

function StiglerCaptureDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 670 240" role="img" aria-label={title} className="w-full h-auto max-h-[260px] select-none">
      {/* Left: Public Interest (Pigou) */}
      <rect x="18" y="22" width="296" height="196" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-eq)" strokeWidth="1.7" />
      <text x="166" y="48" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">
        VISÃO NORMATIVA: INTERESSE PÚBLICO (PIGOU)
      </text>
      <text x="36" y="78" fill="var(--text-ink-soft)" className="text-[10.5px]">• Gatilho: existência de falha de mercado</text>
      <text x="36" y="102" fill="var(--text-ink-soft)" className="text-[10.5px]">• Regulador: benevolente, neutro e informado</text>
      <text x="36" y="126" fill="var(--text-ink-soft)" className="text-[10.5px]">• Objetivo: maximizar bem-estar social (EC + EP)</text>
      <text x="36" y="150" fill="var(--text-ink-soft)" className="text-[10.5px]">• Resultado esperado: elimina peso morto</text>
      <text x="36" y="188" fill="var(--accent-eq)" className="font-mono text-[9.5px] font-semibold">Crítica: ignora incentivos políticos e informação</text>

      {/* Right: Economic Theory of Regulation (Stigler / Peltzman / Olson) */}
      <rect x="348" y="22" width="304" height="196" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-warn)" strokeWidth="1.7" />
      <text x="500" y="48" textAnchor="middle" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">
        ESCOLA DE CHICAGO (STIGLER · PELTZMAN)
      </text>
      <text x="366" y="78" fill="var(--text-ink-soft)" className="text-[10.5px]">• Regulação como mercado (demanda × oferta política)</text>
      <text x="366" y="102" fill="var(--text-ink-soft)" className="text-[10.5px]">• firmas poucas/concentradas vencem maioria difusa</text>
      <text x="366" y="126" fill="var(--text-ink-soft)" className="text-[10.5px]">• Barreiras à entrada, reserva de mercado e subsídios</text>
      <text x="366" y="150" fill="var(--text-ink-soft)" className="text-[10.5px]">• Peltzman: preço intermediário equilibra apoio político</text>
      <text x="366" y="188" fill="var(--accent-danger)" className="font-mono text-[9.5px] font-semibold">Antídoto: transparência, AIR, colegiado e quarentena</text>
    </svg>
  );
}

function NaturalMonopolyRegimesDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 660 285" role="img" aria-label={title} className="w-full h-auto max-h-[305px] select-none">
      <line x1="68" y1="22" x2="68" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />
      <line x1="68" y1="242" x2="615" y2="242" stroke="var(--stroke-ink)" strokeWidth="1.8" />

      {/* Deficit shaded area at First-Best (P = CMg < CMe) */}
      <rect x="68" y="168" width="412" height="28" fill="var(--accent-danger)" opacity="0.18" />

      {/* Decreasing CMe hyperbola */}
      <path d="M 105 46 Q 195 148 565 178" fill="none" stroke="var(--accent-warn)" strokeWidth="2.8" />
      <text x="570" y="176" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">CMe</text>

      {/* Constant CMg below CMe */}
      <line x1="68" y1="196" x2="575" y2="196" stroke="var(--accent-supply)" strokeWidth="2.6" />
      <text x="580" y="200" fill="var(--accent-supply)" className="font-mono text-[10.5px] font-bold">CMg</text>

      {/* Demand and RMg */}
      <line x1="80" y1="36" x2="545" y2="230" stroke="var(--accent-demand)" strokeWidth="2.8" />
      <text x="550" y="228" fill="var(--accent-demand)" className="font-mono text-[10.5px] font-bold">D</text>
      <line x1="80" y1="36" x2="310" y2="236" stroke="var(--text-muted)" strokeWidth="2" strokeDasharray="5 4" />
      <text x="285" y="230" fill="var(--text-muted)" className="font-mono text-[10px]">RMg</text>

      {/* 3 Benchmark Points: Monopoly (230, 99), Second-Best P=CMe (402, 170), First-Best P=CMg (480, 196) */}
      <circle cx="230" cy="99" r="5.5" fill="var(--accent-danger)" />
      <text x="240" y="94" fill="var(--accent-danger)" className="font-mono text-[10px] font-bold">1. Livre (Pm, Qm)</text>

      <circle cx="402" cy="170" r="5.5" fill="var(--accent-warn)" />
      <text x="385" y="156" textAnchor="end" fill="var(--accent-warn)" className="font-mono text-[10px] font-bold">2. Second-Best (P = CMe)</text>

      <circle cx="480" cy="196" r="5.5" fill="var(--accent-eq)" />
      <text x="485" y="214" fill="var(--accent-eq)" className="font-mono text-[10px] font-bold">3. First-Best (P = CMg)</text>

      <text x="260" y="186" textAnchor="middle" fill="var(--accent-danger)" className="font-mono text-[9.5px] font-semibold">
        Déficit no First-Best (CMe &gt; CMg) → exige subsídio
      </text>
    </svg>
  );
}

function PriceCapVsTirDiagram({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 675 245" role="img" aria-label={title} className="w-full h-auto max-h-[265px] select-none">
      {/* Left: Cost-of-Service / TIR */}
      <rect x="16" y="18" width="308" height="210" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-warn)" strokeWidth="1.7" />
      <text x="170" y="44" textAnchor="middle" fill="var(--accent-warn)" className="font-mono text-[10.5px] font-bold">
        CUSTO DO SERVIÇO / TIR (BAIXO INCENTIVO)
      </text>
      <text x="34" y="72" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">RR = Custos + Deprec + s · Base Ativos</text>
      <text x="34" y="98" fill="var(--text-ink-soft)" className="text-[10.5px]">• Tarifa acompanha o custo contábil realizado</text>
      <text x="34" y="120" fill="var(--text-ink-soft)" className="text-[10.5px]">• Baixo risco p/ firma (menor custo de capital)</text>
      <text x="34" y="142" fill="var(--accent-danger)" className="text-[10.5px] font-semibold">• Efeito Averch-Johnson: sobrecapitalização (s &gt; r)</text>
      <text x="34" y="164" fill="var(--accent-danger)" className="text-[10.5px] font-semibold">• Baixo incentivo a cortar custos operacionais</text>
      <text x="34" y="202" fill="var(--text-muted)" className="font-mono text-[9.5px]">Assimetria elevada: exige auditoria pesada</text>

      {/* Right: Price-Cap (RPI - X) */}
      <rect x="348" y="18" width="311" height="210" rx="12" fill="var(--bg-sheet)" stroke="var(--accent-eq)" strokeWidth="1.7" />
      <text x="503" y="44" textAnchor="middle" fill="var(--accent-eq)" className="font-mono text-[10.5px] font-bold">
        PRICE-CAP: IPCA − X (ALTO INCENTIVO)
      </text>
      <text x="366" y="72" fill="var(--text-ink)" className="font-mono text-[10px] font-semibold">Pₜ ≤ Pₜ₋₁ · (1 + IPCA − X ± Q)</text>
      <text x="366" y="98" fill="var(--text-ink-soft)" className="text-[10.5px]">• Teto fixo entre revisões: firma retém economia</text>
      <text x="366" y="120" fill="var(--accent-eq)" className="text-[10.5px] font-semibold">• Forte incentivo à eficiência produtiva e inovação</text>
      <text x="366" y="142" fill="var(--text-ink-soft)" className="text-[10.5px]">• Revisão periódica repassa ganhos via Fator X</text>
      <text x="366" y="164" fill="var(--accent-warn)" className="text-[10.5px] font-semibold">• Risco: corte de qualidade → exige DEC/FEC (Fator Q)</text>
      <text x="366" y="202" fill="var(--text-muted)" className="font-mono text-[9.5px]">Aplicação Brasil: distribuição ANEEL, telecom, rodovias</text>
    </svg>
  );
}
