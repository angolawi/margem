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
