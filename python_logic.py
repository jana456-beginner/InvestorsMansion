import pandas as pd
import numpy as np
import yfinance as yf
from scipy.optimize import minimize
import matplotlib.pyplot as plt

class InvestmentSystem:
    def __init__(self, tickers=['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'SPY', 'AGG', 'GLD']):
        self.tickers = tickers
        self.data = None
        self.returns = None
        
    def fetch_data(self, period='2y'):
        """Fetch historical data from Yahoo Finance"""
        print(f"Fetching data for {self.tickers}...")
        self.data = yf.download(self.tickers, period=period)['Close']
        self.returns = self.data.pct_change().dropna()
        return self.data

    def analyze_risk_profile(self, age, amount, tolerance, horizon):
        """Calculate risk score based on user profile"""
        # Simple scoring logic
        score = 0
        if tolerance == 'High': score += 40
        elif tolerance == 'Medium': score += 25
        else: score += 10
        
        # Age factor (younger = more risk)
        score += max(0, (60 - age) / 2)
        
        # Horizon factor (longer = more risk)
        score += min(20, horizon * 2)
        
        return score

    def optimize_portfolio(self, risk_score):
        """Modern Portfolio Theory Optimization"""
        num_assets = len(self.tickers)
        mean_returns = self.returns.mean()
        cov_matrix = self.returns.cov()
        
        def portfolio_performance(weights):
            returns = np.sum(mean_returns * weights) * 252
            std = np.sqrt(np.dot(weights.T, np.dot(cov_matrix * 252, weights)))
            return returns, std

        def negative_sharpe(weights):
            p_ret, p_std = portfolio_performance(weights)
            return -p_ret / p_std

        constraints = ({'type': 'eq', 'fun': lambda x: np.sum(x) - 1})
        bounds = tuple((0, 1) for _ in range(num_assets))
        
        # Adjust target based on risk score
        # Higher risk score -> optimize for Sharpe
        # Lower risk score -> optimize for minimum variance
        
        if risk_score > 50:
            result = minimize(negative_sharpe, num_assets * [1./num_assets], bounds=bounds, constraints=constraints)
        else:
            def min_variance(weights):
                return portfolio_performance(weights)[1]
            result = minimize(min_variance, num_assets * [1./num_assets], bounds=bounds, constraints=constraints)
            
        return result.x

    def monte_carlo_simulation(self, weights, initial_investment, years=5, simulations=1000):
        """Simulate future returns"""
        mean_returns = self.returns.mean()
        cov_matrix = self.returns.cov()
        
        port_return = np.sum(mean_returns * weights)
        port_std = np.sqrt(np.dot(weights.T, np.dot(cov_matrix, weights)))
        
        results = np.zeros((simulations, years * 252))
        for i in range(simulations):
            daily_returns = np.random.normal(port_return, port_std, years * 252)
            results[i] = initial_investment * np.cumprod(1 + daily_returns)
            
        return results

def main():
    # Example Usage
    system = InvestmentSystem()
    system.fetch_data()
    
    # User Input
    user = {
        'age': 30,
        'amount': 10000,
        'tolerance': 'High',
        'horizon': 10,
        'goals': 'Retirement'
    }
    
    risk_score = system.analyze_risk_profile(user['age'], user['amount'], user['tolerance'], user['horizon'])
    weights = system.optimize_portfolio(risk_score)
    
    print("\n--- Investment Recommendation ---")
    print(f"Risk Score: {risk_score:.2f}")
    print("Recommended Allocation:")
    for ticker, weight in zip(system.tickers, weights):
        if weight > 0.01:
            print(f"  {ticker}: {weight*100:.2f}%")
            
    # Simulation
    sim_results = system.monte_carlo_simulation(weights, user['amount'])
    expected_final = np.mean(sim_results[:, -1])
    print(f"\nProjected Value in 5 years: ${expected_final:,.2f}")

if __name__ == "__main__":
    main()
