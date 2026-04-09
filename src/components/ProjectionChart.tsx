import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ProjectionChartProps {
  data: number[][];
}

export default function ProjectionChart({ data }: ProjectionChartProps) {
  // Transform data for Recharts
  // We'll show the median, 10th percentile, and 90th percentile
  const numPoints = data[0].length;
  const chartData = Array.from({ length: numPoints }, (_, i) => {
    const values = data.map(path => path[i]).sort((a, b) => a - b);
    return {
      name: `Month ${i}`,
      p10: values[Math.floor(values.length * 0.1)],
      median: values[Math.floor(values.length * 0.5)],
      p90: values[Math.floor(values.length * 0.9)],
    };
  });

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis 
            dataKey="name" 
            hide 
          />
          <YAxis 
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
            stroke="#64748b"
            fontSize={12}
          />
          <Tooltip 
            formatter={(value: number) => `₹${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Line type="monotone" dataKey="p90" stroke="#93c5fd" strokeWidth={1} dot={false} strokeDasharray="5 5" name="Optimistic (90th)" />
          <Line type="monotone" dataKey="median" stroke="#2563eb" strokeWidth={2} dot={false} name="Expected (Median)" />
          <Line type="monotone" dataKey="p10" stroke="#f87171" strokeWidth={1} dot={false} strokeDasharray="5 5" name="Conservative (10th)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
