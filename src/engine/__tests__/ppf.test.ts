import { describe, expect, it } from 'vitest';
import { DEFAULT_PPF_PARAMS, marginalOppCostX, ppfYAtX, solvePpf } from '../models/ppf';

describe('PPF (scarcity & opportunity cost) model', () => {
  it('computes constant opportunity cost on linear PPF', () => {
    const m = solvePpf(DEFAULT_PPF_PARAMS); // maxX=80, maxY=40, ratio=0.5
    expect(m.x).toBe(40);
    expect(m.y).toBe(20);
    expect(m.oppCostX).toBe(0.5);
    expect(m.oppCostY).toBe(2);
    expect(m.status).toBe('efficient');
  });

  it('shows increasing opportunity cost on bowed-out concave PPF', () => {
    const lowX = marginalOppCostX(10, 80, 40, 2);
    const midX = marginalOppCostX(40, 80, 40, 2);
    const highX = marginalOppCostX(70, 80, 40, 2);
    expect(midX).toBeGreaterThan(lowX);
    expect(highX).toBeGreaterThan(midX);
  });

  it('marks interior points (efficiency < 1) as inefficient', () => {
    const m = solvePpf({ ...DEFAULT_PPF_PARAMS, efficiency: 0.6 });
    expect(m.status).toBe('inefficient');
    expect(m.x).toBe(24);
    expect(m.y).toBe(12);
  });

  it('expands frontier proportionally with economic growth', () => {
    const m = solvePpf({ ...DEFAULT_PPF_PARAMS, growth: 1.25 });
    expect(m.capX).toBe(100);
    expect(m.capY).toBe(50);
  });

  it('allows consumption outside PPF when terms of trade beat domestic opportunity cost', () => {
    const m = solvePpf({ ...DEFAULT_PPF_PARAMS, tradePrice: 0.8 }); // domestic oppCost = 0.5
    expect(m.tradePoint).not.toBeNull();
    const frontierYAtTradeX = ppfYAtX(m.tradePoint!.x, m.capX, m.capY, 1);
    expect(m.tradePoint!.y).toBeGreaterThan(frontierYAtTradeX);
  });
});
