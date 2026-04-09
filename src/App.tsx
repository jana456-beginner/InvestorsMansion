/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Layout, PieChart as PieChartIcon, LineChart as LineChartIcon, Table, Info, RefreshCw, ChevronRight, LogOut } from 'lucide-react';
import axios from 'axios';
import RiskForm from './components/RiskForm';
import PortfolioChart from './components/PortfolioChart';
import ProjectionChart from './components/ProjectionChart';
import MarketTable from './components/MarketTable';
import AIAdvisor from './components/AIAdvisor';
import Login from './components/Login';
import { optimizePortfolio, runMonteCarlo } from './lib/finance-utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [userProfile, setUserProfile] = React.useState<any>(null);
  const [allocation, setAllocation] = React.useState<any>(null);
  const [projections, setProjections] = React.useState<number[][] | null>(null);
  const [marketData, setMarketData] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchMarketData();
  }, []);

  const fetchMarketData = async () => {
    try {
      const response = await axios.get('/api/market-data');
      setMarketData(response.data);
    } catch (error) {
      console.error('Failed to fetch market data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = (data: any) => {
    setUserProfile(data);
    const optimized = optimizePortfolio([], data.tolerance);
    setAllocation(optimized);
    
    // Run simulation
    // Assuming 8% return for High, 6% for Medium, 4% for Low
    const returns = { High: 0.10, Medium: 0.07, Low: 0.04 };
    const vols = { High: 0.18, Medium: 0.12, Low: 0.06 };
    
    const sim = runMonteCarlo(
      data.amount,
      5, // 5 years
      returns[data.tolerance as keyof typeof returns],
      vols[data.tolerance as keyof typeof vols],
      50
    );
    setProjections(sim);
    
    // Scroll to results
    setTimeout(() => {
      document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-[url('/background.png')] bg-cover bg-center bg-fixed text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
              <img src="/logo.png" alt="InvestorsMansion Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-xl tracking-tight">InvestorsMansion</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchMarketData}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
              title="Refresh Market Data"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <div className="h-8 w-px bg-slate-200" />
            <div className="text-sm font-medium text-slate-600 hidden sm:block">
              Market Status: <span className="text-emerald-600">Open</span>
            </div>
            <div className="h-8 w-px bg-slate-200" />
            <button 
              onClick={() => setIsAuthenticated(false)}
              className="flex flex-row items-center gap-2 p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors text-slate-500 font-medium text-sm"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Input & Market */}
          <div className="lg:col-span-5 space-y-8">
            <section>
              <RiskForm onSubmit={handleProfileSubmit} />
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-2">
                  <Table className="w-5 h-5 text-blue-600" />
                  Market Watchlist
                </h3>
              </div>
              <MarketTable data={marketData} />
            </section>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatePresence mode="wait">
              {!userProfile ? (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center space-y-4 h-full min-h-[600px]"
                >
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center">
                    <Info className="w-10 h-10 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Ready to start?</h2>
                  <p className="text-slate-500 max-w-md">
                    Complete your investor profile on the left to see your personalized portfolio allocation and performance projections.
                  </p>
                  <div className="flex items-center gap-2 text-blue-600 font-medium animate-pulse">
                    <ChevronRight className="w-5 h-5" />
                    Waiting for input
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  id="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  {/* Allocation & Projections Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                      <h3 className="font-semibold mb-6 flex items-center gap-2">
                        <PieChartIcon className="w-5 h-5 text-blue-600" />
                        Recommended Allocation
                      </h3>
                      <PortfolioChart allocation={allocation} />
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold flex items-center gap-2">
                          <LineChartIcon className="w-5 h-5 text-blue-600" />
                          5-Year Projection
                        </h3>
                        <div className="text-xs text-slate-400">Monte Carlo (n=50)</div>
                      </div>
                      {projections && <ProjectionChart data={projections} />}
                    </div>
                  </div>

                  {/* AI Advisor */}
                  <AIAdvisor userProfile={userProfile} allocation={allocation} />

                  {/* Risk Assessment Summary */}
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-semibold mb-4">Portfolio Strategy Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="p-4 bg-slate-50 rounded-xl">
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Target Return</div>
                        <div className="text-2xl font-bold text-blue-600">
                          {userProfile.tolerance === 'High' ? '10-12%' : userProfile.tolerance === 'Medium' ? '7-9%' : '4-5%'}
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl">
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Risk Level</div>
                        <div className="text-2xl font-bold text-slate-900">{userProfile.tolerance}</div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl">
                        <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Diversification</div>
                        <div className="text-2xl font-bold text-emerald-600">Optimal</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2026 InvestorsMansion Systems. For educational purposes only. Not financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}

