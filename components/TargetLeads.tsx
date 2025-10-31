
import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const data = [{ name: 'Leads', value: 50, fill: '#8B5CF6' }];

const TargetLeads: React.FC = () => {
    return (
        <div className="h-full flex flex-col items-center justify-center">
            <div className="relative w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                        innerRadius="80%"
                        outerRadius="100%"
                        data={data}
                        startAngle={90}
                        endAngle={-270}
                        barSize={12}
                    >
                        <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                        <RadialBar background={{ fill: '#E5E7EB' }} dataKey="value" cornerRadius={10} />
                    </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-primary dark:text-primary-light">50%</span>
                    <span className="text-sm text-light-text-secondary dark:text-dark-text-secondary">Target Leads</span>
                </div>
            </div>
            <button className="mt-6 text-primary dark:text-primary-light text-sm font-semibold hover:underline">
                See Details
            </button>
        </div>
    );
};

export default TargetLeads;
