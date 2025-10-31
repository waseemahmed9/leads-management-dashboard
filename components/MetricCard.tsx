
import React from 'react';
import { TrendingUpIcon, TrendingDownIcon } from './icons';

interface MetricCardProps {
  icon: React.ReactElement;
  title: string;
  value: string;
  percentage: number;
  trend: 'up' | 'down';
}

const TrendIndicator: React.FC<{ trend: 'up' | 'down'; percentage: number }> = ({ trend, percentage }) => {
    const isUp = trend === 'up';
    const colorClass = isUp ? 'text-yellow-500' : 'text-red-500';
    const bgColorClass = isUp ? 'bg-yellow-100 dark:bg-yellow-900/50' : 'bg-red-100 dark:bg-red-900/50';
    const Icon = isUp ? TrendingUpIcon : TrendingDownIcon;

    return (
        <div className={`flex items-center space-x-1 text-xs font-semibold px-2 py-1 rounded-full ${bgColorClass} ${colorClass}`}>
            <span>{percentage}%</span>
            <Icon className="w-4 h-4" />
        </div>
    );
};

const MetricCard: React.FC<MetricCardProps> = ({ icon, title, value, percentage, trend }) => {
  return (
    <div className="bg-white dark:bg-dark-bg-card p-6 rounded-xl shadow-md">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary-bg dark:bg-dark-bg rounded-lg">{icon}</div>
          <span className="text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">{title}</span>
        </div>
        <TrendIndicator trend={trend} percentage={percentage} />
      </div>
      <p className="text-3xl font-bold text-light-text dark:text-dark-text">{value}</p>
    </div>
  );
};

export default MetricCard;
