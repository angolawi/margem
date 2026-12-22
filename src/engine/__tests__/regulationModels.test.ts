import { describe, expect, it } from 'vitest';
import { getModel } from '../index';
import {
  DEFAULT_SURPLUS_EFFICIENCY_PARAMS,
  solveSurplusEfficiency,
} from '../models/surplusEfficiency';
import {
  DEFAULT_MARKET_STRUCTURES_PARAMS,
  solveMarketStructures,
} from '../models/marketStructures';
import {
  DEFAULT_MARKET_FAILURES_PARAMS,
  solveMarketFailures,
} from '../models/marketFailures';
import {
  DEFAULT_PUBLIC_STABILIZATION_PARAMS,
  solvePublicStabilization,
} from '../models/publicStabilization';
import {
  DEFAULT_NATURAL_MONOPOLY_PARAMS,
  solveNaturalMonopolyRegulation,
} from '../models/naturalMonopolyRegulation';

describe('New syllabus economic simulation models', () => {
  it('registers all 5 new models in the central registry', () => {
    for (const id of [
      'surplus-efficiency',
      'market-structures',
      'market-failures',
      'public-stabilization',
      'natural-monopoly-regulation',
    ]) {
      const model = getModel(id);
      expect(model.id).toBe(id);
      const state = model.evaluate(model.defaultParams);
      expect(state.curves.length).toBeGreaterThanOrEqual(2);
      expect(state.kpis.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('surplus-efficiency maximizes welfare with zero DWL at free equilibrium and generates exact DWL under tax or cap', () => {
    const free = solveSurplusEfficiency(DEFAULT_SURPLUS_EFFICIENCY_PARAMS);
    expect(free.qFree).toBe(50);
    expect(free.pFree).toBe(35);
    expect(free.cs).toBe(625);
    expect(free.ps).toBe(625);
    expect(free.totalWelfare).toBe(1250);
    expect(free.dwl).toBe(0);

    const taxed = solveSurplusEfficiency({
      ...DEFAULT_SURPLUS_EFFICIENCY_PARAMS,
      unitTax: 10,
    });
    expect(taxed.qTraded).toBe(40);
    expect(taxed.pBuyer).toBe(40);
    expect(taxed.pSeller).toBe(30);
    expect(taxed.taxRevenue).toBe(400);
    expect(taxed.dwl).toBe(50);

    const capped = solveSurplusEfficiency({
      ...DEFAULT_SURPLUS_EFFICIENCY_PARAMS,
      priceCap: 25,
    });
    expect(capped.qTraded).toBe(30);
    expect(capped.shortage).toBe(40);
    expect(capped.dwl).toBe(200);
  });

  it('market-structures bridges Monopoly (N=1), Cournot Oligopoly (N>=2), and Perfect Competition', () => {
    const mono = solveMarketStructures({
      ...DEFAULT_MARKET_STRUCTURES_PARAMS,
      firmCount: 1,
      competitiveMode: 0,
    });
    expect(mono.qActive).toBe(40);
    expect(mono.pActive).toBe(60);
    expect(mono.dwl).toBe(800);
    expect(mono.hhi).toBe(10000);
    expect(mono.lerner).toBeCloseTo(0.67, 2);

    const cournot3 = solveMarketStructures({
      ...DEFAULT_MARKET_STRUCTURES_PARAMS,
      firmCount: 3,
      competitiveMode: 0,
    });
    expect(cournot3.qActive).toBe(60);
    expect(cournot3.pActive).toBe(40);
    expect(cournot3.dwl).toBe(200);
    expect(cournot3.hhi).toBe(3333);

    const comp = solveMarketStructures({
      ...DEFAULT_MARKET_STRUCTURES_PARAMS,
      competitiveMode: 1,
    });
    expect(comp.qActive).toBe(80);
    expect(comp.pActive).toBe(20);
    expect(comp.lerner).toBe(0);
    expect(comp.dwl).toBe(0);
    expect(comp.hhi).toBe(0);
  });

  it('market-failures internalizes negative and positive externalities when Pigouvian tax/subsidy equals marginal damage/benefit', () => {
    const unreg = solveMarketFailures(DEFAULT_MARKET_FAILURES_PARAMS);
    expect(unreg.qMarket).toBe(40);
    expect(unreg.qSocial).toBe(30);
    expect(unreg.dwl).toBe(100);

    const pigouFixed = solveMarketFailures({
      ...DEFAULT_MARKET_FAILURES_PARAMS,
      pigouTax: 20,
    });
    expect(pigouFixed.qMarket).toBe(30);
    expect(pigouFixed.dwl).toBe(0);

    const semiPublic = solveMarketFailures({
      ...DEFAULT_MARKET_FAILURES_PARAMS,
      externalCost: 0,
      externalBenefit: 16,
      pigouTax: 0,
    });
    expect(semiPublic.qMarket).toBe(40);
    expect(semiPublic.qSocial).toBe(48);
    expect(semiPublic.dwl).toBe(64);

    const subsidized = solveMarketFailures({
      ...DEFAULT_MARKET_FAILURES_PARAMS,
      externalCost: 0,
      externalBenefit: 16,
      pigouTax: -16,
    });
    expect(subsidized.qMarket).toBe(48);
    expect(subsidized.dwl).toBe(0);
  });

  it('public-stabilization closes recessionary gap via countercyclical stimulus and expands potential Y* via infrastructure', () => {
    const base = solvePublicStabilization(DEFAULT_PUBLIC_STABILIZATION_PARAMS);
    expect(base.yEq).toBe(80);
    expect(base.yPotential).toBe(80);
    expect(base.outputGap).toBe(0);
    expect(base.inflationEq).toBe(4);

    const recession = solvePublicStabilization({
      ...DEFAULT_PUBLIC_STABILIZATION_PARAMS,
      cycleShock: -21,
    });
    expect(recession.yEq).toBe(68);
    expect(recession.outputGap).toBe(-12);

    const stabilized = solvePublicStabilization({
      ...DEFAULT_PUBLIC_STABILIZATION_PARAMS,
      cycleShock: -21,
      fiscalStimulus: 14,
    });
    expect(stabilized.yEq).toBe(80);
    expect(stabilized.outputGap).toBe(0);
    expect(stabilized.inflationEq).toBe(4);

    const developed = solvePublicStabilization({
      ...DEFAULT_PUBLIC_STABILIZATION_PARAMS,
      infraInvestment: 20,
    });
    expect(developed.yPotential).toBe(96);
    expect(developed.yEq).toBe(96);
    expect(developed.inflationEq).toBe(4);
  });

  it('natural-monopoly-regulation reproduces First-Best deficit, TIR break-even, Averch-Johnson inflation, and Price-Cap efficiency', () => {
    const free = solveNaturalMonopolyRegulation({
      ...DEFAULT_NATURAL_MONOPOLY_PARAMS,
      regime: 0,
    });
    expect(free.quantity).toBe(40);
    expect(free.price).toBe(60);
    expect(free.profit).toBe(900);
    expect(free.dwl).toBe(800);

    const firstBest = solveNaturalMonopolyRegulation({
      ...DEFAULT_NATURAL_MONOPOLY_PARAMS,
      regime: 1,
    });
    expect(firstBest.price).toBe(20);
    expect(firstBest.quantity).toBe(80);
    expect(firstBest.profit).toBe(-700); // exact -CF deficit
    expect(firstBest.dwl).toBe(0);

    const tir = solveNaturalMonopolyRegulation({
      ...DEFAULT_NATURAL_MONOPOLY_PARAMS,
      regime: 2,
      averchJohnsonPadding: 0,
    });
    expect(tir.quantity).toBe(70);
    expect(tir.price).toBe(30);
    expect(tir.profit).toBe(0);
    expect(tir.dwl).toBe(50);

    const priceCap = solveNaturalMonopolyRegulation({
      ...DEFAULT_NATURAL_MONOPOLY_PARAMS,
      regime: 3,
      xFactor: 4,
      efficiencyGain: 5,
    });
    expect(priceCap.price).toBe(26); // lower than TIR tariff 30!
    expect(priceCap.quantity).toBe(74);
    expect(priceCap.effectiveMc).toBe(15);
    expect(priceCap.profit).toBeGreaterThan(0); // firm earns incentive profit while consumer pays less
  });
});
