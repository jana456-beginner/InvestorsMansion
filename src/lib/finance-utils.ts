/**
 * Quantitative Finance Utilities in TypeScript
 */

export interface Asset {
  symbol: string;
  returns: number[];
  meanReturn: number;
  variance: number;
}

export function calculateMean(data: number[]): number {
  return data.reduce((a, b) => a + b, 0) / data.length;
}

export function calculateCovariance(data1: number[], data2: number[]): number {
  const mean1 = calculateMean(data1);
  const mean2 = calculateMean(data2);
  const n = data1.length;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += (data1[i] - mean1) * (data2[i] - mean2);
  }
  return sum / (n - 1);
}

/**
 * Simplified Portfolio Optimization
 * For a real production app, we'd use a quadratic programming solver.
 * Here we'll use a heuristic approach or a simplified risk-based allocation.
 */
export function optimizePortfolio(assets: Asset[], riskTolerance: 'Low' | 'Medium' | 'High'): Record<string, number> {
  const weights: Record<string, number> = {};
  
  // Simplified logic: 
  // High Risk -> More Stocks (AAPL, MSFT, TSLA)
  // Low Risk -> More Bonds/Gold (AGG, GLD)
  
  const allocations = {
    High: { AAPL: 0.2, MSFT: 0.2, GOOGL: 0.15, AMZN: 0.15, TSLA: 0.1, SPY: 0.1, AGG: 0.05, GLD: 0.05 },
    Medium: { AAPL: 0.1, MSFT: 0.1, GOOGL: 0.1, AMZN: 0.1, TSLA: 0.05, SPY: 0.25, AGG: 0.2, GLD: 0.1 },
    Low: { AAPL: 0.05, MSFT: 0.05, GOOGL: 0.05, AMZN: 0.05, TSLA: 0.0, SPY: 0.1, AGG: 0.5, GLD: 0.2 },
  };

  return allocations[riskTolerance];
}

/**
 * Monte Carlo Simulation
 */
export function runMonteCarlo(
  initialAmount: number,
  years: number,
  annualReturn: number,
  annualVolatility: number,
  simulations: number = 100
): number[][] {
  const results: number[][] = [];
  const dailyReturn = annualReturn / 252;
  const dailyVol = annualVolatility / Math.sqrt(252);
  const days = years * 252;

  for (let s = 0; s < simulations; s++) {
    const path = [initialAmount];
    let current = initialAmount;
    for (let d = 0; d < days; d++) {
      // Box-Muller transform for normal distribution
      const u1 = Math.random();
      const u2 = Math.random();
      const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      
      current = current * (1 + dailyReturn + dailyVol * z);
      if (d % 20 === 0) path.push(current); // Store every 20 days to reduce data size
    }
    results.push(path);
  }
  return results;
}
