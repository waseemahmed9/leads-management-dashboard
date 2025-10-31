
import React from 'react';
import MetricCard from '../components/MetricCard';
import SalesChart from '../components/SalesChart';
import TargetLeads from '../components/TargetLeads';
import LeadSources from '../components/LeadSources';
import { UsersIcon, FileIcon, TrendingUpIcon, TrendingDownIcon } from '../components/icons';

const Dashboard: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <div className="relative">
                    <select className="appearance-none bg-white dark:bg-dark-bg-card border border-light-border dark:border-dark-border rounded-lg py-2 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                        <option>Filter by Date</option>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard icon={<UsersIcon className="w-6 h-6 text-indigo-500" />} title="Total Leads" value="2,512" percentage={16} trend="down" />
                <MetricCard icon={<UsersIcon className="w-6 h-6 text-sky-500" />} title="Contacted" value="1,503" percentage={16} trend="up" />
                <MetricCard icon={<FileIcon className="w-6 h-6 text-purple-500" />} title="Closes" value="124" percentage={16} trend="up" />
                <MetricCard icon={<FileIcon className="w-6 h-6 text-pink-500" />} title="Pending" value="2" percentage={16} trend="down" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-dark-bg-card p-6 rounded-xl shadow-md">
                    <SalesChart />
                </div>
                <div className="space-y-6">
                    <div className="bg-white dark:bg-dark-bg-card p-6 rounded-xl shadow-md h-full">
                        <TargetLeads />
                    </div>
                </div>
            </div>
            
            <div className="grid grid-cols-1">
                 <div className="bg-white dark:bg-dark-bg-card p-6 rounded-xl shadow-md">
                    <LeadSources />
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
