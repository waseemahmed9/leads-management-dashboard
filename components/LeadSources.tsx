
import React from 'react';
import { TrendingUpIcon } from './icons';

const leadSourcesData = [
    { name: 'CSV', percentage: 16, progress: 40 },
    { name: 'Facebook', percentage: 16, progress: 60 },
    { name: 'X', percentage: 16, progress: 30 },
    { name: 'Website', percentage: 16, progress: 80 },
];

const LeadSourceItem: React.FC<{ name: string; percentage: number; progress: number }> = ({ name, percentage, progress }) => (
    <div className="flex items-center space-x-4 py-2">
        <div className="flex-1">
            <p className="text-sm font-medium">{name}</p>
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 mt-1">
                <div className="bg-primary h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
        <div className="flex items-center space-x-1 text-xs font-semibold text-yellow-500">
            <span>{percentage}%</span>
            <TrendingUpIcon className="w-4 h-4" />
        </div>
    </div>
);

const LeadSources: React.FC = () => {
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Lead Source</h3>
                <button className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors">
                    Add Leads
                </button>
            </div>
            <div className="space-y-2">
                {leadSourcesData.map(source => (
                    <LeadSourceItem key={source.name} {...source} />
                ))}
            </div>
            <div className="text-center mt-4">
                 <button className="text-primary dark:text-primary-light text-sm font-semibold hover:underline">
                    See More
                </button>
            </div>
        </div>
    );
};

export default LeadSources;
