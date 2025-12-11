import React from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import { ChartDataPoint } from '../types';

interface HistoryChartProps {
  data: ChartDataPoint[];
  base: string;
  target: string;
  isLoading: boolean;
  isDark: boolean;
}

const HistoryChart: React.FC<HistoryChartProps> = ({ data, base, target, isLoading, isDark }) => {
  if (isLoading) {
    return (
      <div className="h-64 w-full flex items-center justify-center glass-panel rounded-2xl animate-pulse">
        <span className="text-indigo-400 dark:text-indigo-300 font-medium tracking-wider">LOADING DATA...</span>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-64 w-full flex items-center justify-center glass-panel rounded-2xl">
        <span className="text-gray-500 font-medium">No historical data available.</span>
      </div>
    );
  }

  // Dynamic colors based on theme
  const strokeColor = isDark ? '#818cf8' : '#4f46e5'; // indigo-400 vs indigo-600
  const axisColor = isDark ? '#94a3b8' : '#94a3b8'; // slate-400
  const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
  const tooltipBg = isDark ? 'rgba(2, 6, 23, 0.95)' : 'rgba(255, 255, 255, 0.95)';
  const tooltipText = isDark ? '#cbd5e1' : '#64748b';
  const tooltipBorder = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(203, 213, 225, 0.5)';

  return (
    <div className="w-full glass-panel p-6 rounded-2xl mt-8 relative overflow-hidden">
      {/* Glow Effect behind chart */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none"></div>

      <div className="mb-6 relative z-10">
        <h3 className="text-lg font-bold text-slate-800 dark:text-gray-100 font-['Orbitron'] tracking-wide transition-colors duration-300">Market Trend</h3>
        <p className="text-xs text-slate-500 dark:text-indigo-300/80 uppercase tracking-widest opacity-80">
          Last 30 Days ({base} → {target})
        </p>
      </div>
      
      <div className="h-64 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={strokeColor} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={strokeColor} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 11, fill: axisColor }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getDate()}/${date.getMonth() + 1}`;
              }}
              minTickGap={30}
            />
            <YAxis 
              domain={['auto', 'auto']} 
              tick={{ fontSize: 11, fill: axisColor }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => val.toFixed(2)}
              width={40}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: tooltipBg, 
                borderRadius: '12px', 
                border: `1px solid ${tooltipBorder}`,
                backdropFilter: 'blur(8px)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
              }}
              labelStyle={{ color: tooltipText, fontSize: '11px', marginBottom: '4px' }}
              itemStyle={{ color: strokeColor, fontWeight: 600 }}
              formatter={(value: number) => [value.toFixed(4), '']}
            />
            <Area 
              type="monotone" 
              dataKey="rate" 
              stroke={strokeColor} 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRate)" 
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoryChart;