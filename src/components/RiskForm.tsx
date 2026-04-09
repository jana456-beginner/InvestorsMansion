import React from 'react';
import { User, IndianRupee, Calendar, Target, Shield } from 'lucide-react';

interface RiskFormProps {
  onSubmit: (data: any) => void;
}

export default function RiskForm({ onSubmit }: RiskFormProps) {
  const [formData, setFormData] = React.useState({
    age: 30,
    amount: 10000,
    tolerance: 'Medium',
    horizon: 10,
    goals: 'Wealth Building',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-slate-900 flex items-center gap-2">
          <Shield className="w-6 h-6 text-blue-600" />
          Investor Profile
        </h2>
        <p className="text-slate-500 text-sm">Fill in your details to generate a personalized investment strategy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <User className="w-4 h-4" /> Age
          </label>
          <input
            type="number"
            min="18"
            max="200"
            required
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <IndianRupee className="w-4 h-4" /> Investment Amount (₹)
          </label>
          <input
            type="number"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: parseInt(e.target.value) })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Shield className="w-4 h-4" /> Risk Tolerance
          </label>
          <select
            value={formData.tolerance}
            onChange={(e) => setFormData({ ...formData, tolerance: e.target.value })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-white"
          >
            <option value="Low">Low (Conservative)</option>
            <option value="Medium">Medium (Balanced)</option>
            <option value="High">High (Aggressive)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Investment Horizon (Years)
          </label>
          <input
            type="number"
            value={formData.horizon}
            onChange={(e) => setFormData({ ...formData, horizon: parseInt(e.target.value) })}
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
          <Target className="w-4 h-4" /> Financial Goals
        </label>
        <textarea
          value={formData.goals}
          onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
          className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24 resize-none"
          placeholder="e.g., Saving for retirement, buying a house, children's education..."
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-lg shadow-blue-200"
      >
        Generate Recommendations
      </button>
    </form>
  );
}
