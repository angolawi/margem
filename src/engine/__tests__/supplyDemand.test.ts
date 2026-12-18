import { describe, expect, it } from 'vitest';
import {
  DEFAULT_SUPPLY_DEMAND_PARAMS,
  quantityDemanded,
  quantitySupplied,
  solveSupplyDemand,
  supplyDemandModel,
} from '../models/supplyDemand';
import { evaluateSimulation } from '../index';

describe('supplyDemand model', () => {
  it('computes exact baseline equilibrium and surpluses', () => {
    // Qd = 100 - 2P, Qo = -20 + 2P => P* = 30, Q* = 40
    const res = solveSupplyDemand(DEFAULT_SUPPLY_DEMAND_PARAMS);
    expect(res.equilibrium).toEqual({ p: 30, q: 40 });
    expect(res.demandChokePrice).toBe(50);
    expect(res.supplyMinPrice).toBe(10);
    expect(res.consumerSurplus).toBe(400);
    expect(res.producerSurplus).toBe(400);
    expect(res.totalSurplus).toBe(800);
  });

  it('raises price and quantity when demand shifts right', () => {
    // Qd = 116 - 2P, Qo = -20 + 2P => 4P = 136 => P* = 34, Q* = 48
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      demandShift: 16,
    });
    expect(res.equilibrium).toEqual({ p: 34, q: 48 });
    expect(res.consumerSurplus).toBeGreaterThan(400);
    expect(res.producerSurplus).toBeGreaterThan(400);
  });

  it('raises price and lowers quantity when supply shifts left (coffee drought)', () => {
    // Qd = 100 - 2P, Qo = -36 + 2P => 4P = 136 => P* = 34, Q* = 32
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      supplyShift: -16,
    });
    expect(res.equilibrium).toEqual({ p: 34, q: 32 });
    expect(res.consumerSurplus).toBeLessThan(400);
  });

  it('detects shortage (excess demand) when observed price is below equilibrium', () => {
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      observedPrice: 20,
    });
    // Qd(20) = 60, Qo(20) = 20 => shortage of 40, traded = 20
    expect(res.observed).not.toBeNull();
    expect(res.observed?.qd).toBe(60);
    expect(res.observed?.qs).toBe(20);
    expect(res.observed?.traded).toBe(20);
    expect(res.observed?.status).toBe('shortage');
    expect(res.observed?.imbalance).toBe(-40);
    // DWL = 0.5 * (40 - 20) * (40 - 20) = 200
    expect(res.observed?.dwl).toBe(200);
  });

  it('detects surplus (excess supply) when observed price is above equilibrium', () => {
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      observedPrice: 40,
    });
    // Qd(40) = 20, Qo(40) = 60 => surplus of 40, traded = 20
    expect(res.observed?.qd).toBe(20);
    expect(res.observed?.qs).toBe(60);
    expect(res.observed?.traded).toBe(20);
    expect(res.observed?.status).toBe('surplus');
    expect(res.observed?.imbalance).toBe(40);
    expect(res.observed?.dwl).toBe(200);
  });

  it('handles exact equilibrium observed price as balanced', () => {
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      observedPrice: 30,
    });
    expect(res.observed?.status).toBe('balanced');
    expect(res.observed?.imbalance).toBe(0);
    expect(res.observed?.dwl).toBe(0);
  });

  it('clamps negative quantities to zero', () => {
    expect(quantityDemanded(DEFAULT_SUPPLY_DEMAND_PARAMS, 100)).toBe(0);
    expect(quantitySupplied(DEFAULT_SUPPLY_DEMAND_PARAMS, 5)).toBe(0);
  });

  it('returns null equilibrium when curves never intersect in the positive quadrant', () => {
    const res = solveSupplyDemand({
      ...DEFAULT_SUPPLY_DEMAND_PARAMS,
      demandIntercept: 10,
      supplyIntercept: -100,
    });
    expect(res.equilibrium).toBeNull();
  });

  it('computes KPI deltas and ghost equilibrium via evaluateSimulation', () => {
    const base = evaluateSimulation('supply-demand', DEFAULT_SUPPLY_DEMAND_PARAMS);
    const shifted = evaluateSimulation(
      'supply-demand',
      { ...DEFAULT_SUPPLY_DEMAND_PARAMS, supplyShift: -16 },
      { ghostParams: DEFAULT_SUPPLY_DEMAND_PARAMS, ghostLabel: 'E₁' },
      base.state.kpis,
    );
    expect(shifted.ghost?.equilibrium).toEqual({ x: 40, y: 30 });
    const priceKpi = shifted.state.kpis.find((k) => k.id === 'price');
    expect(priceKpi?.delta).toBe('+R$ 4,00');
    expect(priceKpi?.deltaDirection).toBe('up');
    const qtyKpi = shifted.state.kpis.find((k) => k.id === 'quantity');
    expect(qtyKpi?.delta).toBe('−8 mil');
    expect(qtyKpi?.deltaDirection).toBe('down');
  });

  it('respects visibility flags for progressive disclosure', () => {
    const state = supplyDemandModel.evaluate(DEFAULT_SUPPLY_DEMAND_PARAMS, {
      showDemand: true,
      showSupply: false,
      showEquilibrium: false,
    });
    expect(state.curves.map((c) => c.id)).toEqual(['demand']);
    expect(state.markers).toHaveLength(0);
  });
});
