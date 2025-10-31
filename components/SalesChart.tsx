import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, TooltipProps } from 'recharts';
import { TrendingUpIcon } from './icons';

const data = [
  { name: 'Jan', sales: 400 },
  { name: 'Feb', sales: 300 },
  { name: 'Mar', sales: 600 },
  { name: 'Apr', sales: 450 },
  { name: 'May', sales: 700 },
  { name: 'Jun', sales: 500 },
  { name: 'Jul', sales: 800 },
];

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900 text-white p-2 rounded-md shadow-lg">
                <p className="font-bold">{`$${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

const SalesChart: React.FC = () => {
  return (
    <div className="h-96">
      <div className="flex items-start justify-between mb-6">
        <div>
            <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Total Sales</p>
            <p className="text-3xl font-bold">$1,124,000</p>
        </div>
        <div className="flex items-center space-x-2">
            <span className="text-sm font-semibold text-yellow-500">16%</span>
            <TrendingUpIcon className="w-5 h-5 text-yellow-500" />
            <select className="appearance-none bg-gray-100 dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-lg py-1 pl-3 pr-8 text-xs focus:outline-none">
                <option>Weekly</option>
                <option>Monthly</option>
            </select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: -20,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8884d8" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.3)" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#8884d8', strokeWidth: 2, strokeDasharray: '3 3' }}/>
          <Area type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;