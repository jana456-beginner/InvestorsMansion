import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MarketData {
  symbol: string;
  name: string;
  price: number;
  change: number;
}

interface MarketTableProps {
  data: MarketData[];
}

export default function MarketTable({ data }: MarketTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Asset</th>
            <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Price</th>
            <th className="py-4 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">24h Change</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {data.map((asset) => (
            <tr key={asset.symbol} className="hover:bg-slate-50 transition-colors">
              <td className="py-4 px-4">
                <div className="font-medium text-slate-900">{asset.symbol}</div>
                <div className="text-xs text-slate-500">{asset.name}</div>
              </td>
              <td className="py-4 px-4 font-mono text-slate-700">
                ₹{asset.price?.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td className="py-4 px-4">
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  asset.change > 0 ? 'text-emerald-600' : asset.change < 0 ? 'text-rose-600' : 'text-slate-400'
                }`}>
                  {asset.change > 0 ? <TrendingUp className="w-4 h-4" /> : asset.change < 0 ? <TrendingDown className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
                  {asset.change?.toFixed(2)}%
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
