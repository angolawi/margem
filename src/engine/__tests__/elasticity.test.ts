import { describe, expect, it } from 'vitest';
import {
  DEFAULT_ELASTICITY_PARAMS,
  crossPriceElasticity,
  incomeElasticity,
  midpointElasticity,
  solveElasticity,
} from '../models/elasticity';

describe('elasticity model', () => {
  it('computes midpoint (arc) elasticity accurately', () => {
    // P: 4 -> 6 (+40%), Q: 60 -> 40 (-40%) => Ep = -1.0
    expect(midpointElasticity(60, 40, 4, 6)).toBeCloseTo(-1, 5);
  });

  it('identifies inelastic demand where price hike increases total revenue', () => {
    const m = solveElasticity({ ...DEFAULT_ELASTICITY_PARAMS, slope: 2, p1: 5, p2: 7 });
    expect(m.classification).toBe('inelastica');
    expect(m.absElasticity).toBeLessThan(1);
    expect(m.revenue2).toBeGreaterThan(m.revenue1);
  });

  it('identifies elastic demand where price hike decreases total revenue', () => {
    const m = solveElasticity({ ...DEFAULT_ELASTICITY_PARAMS, slope: 18, p1: 5, p2: 7 });
    expect(m.classification).toBe('elastica');
    expect(m.absElasticity).toBeGreaterThan(1);
    expect(m.revenue2).toBeLessThan(m.revenue1);
  });

  it('handles perfectly inelastic demand (slope = 0)', () => {
    const m = solveElasticity({ ...DEFAULT_ELASTICITY_PARAMS, slope: 0, p1: 4, p2: 10 });
    expect(m.classification).toBe('perfeitamente-inelastica');
    expect(m.q1).toBe(m.q2);
    expect(m.revenueDelta).toBeGreaterThan(0);
  });

  it('computes positive cross-price elasticity for substitutes and negative for complements', () => {
    expect(crossPriceElasticity(20, 30, 5, 6)).toBeGreaterThan(0); // etanol vs gasolina
    expect(crossPriceElasticity(20, 14, 5, 6)).toBeLessThan(0); // café vs filtro
  });

  it('computes income elasticity for normal and inferior goods', () => {
    expect(incomeElasticity(10, 14, 3000, 3600)).toBeGreaterThan(0);
    expect(incomeElasticity(10, 7, 3000, 3600)).toBeLessThan(0);
  });
});
