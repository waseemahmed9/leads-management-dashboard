
import React from 'react';
import { EditIcon, DeleteIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '../components/icons';

interface Client {
  id: number;
  avatar: string;
  name: string;
  email: string;
  code: string;
  phone: string;
  country: string;
}

const clientsData: Client[] = [
    { id: 1, avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'Aucity Infotech FZCO', email: 'info@aucity.ae', code: 'ACIN01', phone: '+91 99999 99991', country: 'India' },
    { id: 2, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech', email: 'info@abcinfotech.com', code: 'ABC1', phone: '+91 99999 99992', country: 'India' },
    { id: 3, avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'NEW Infotech', email: 'info@newinfotech.in', code: 'NEW', phone: '+91 99999 99993', country: 'India' },
    { id: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech 2', email: 'info2@aucity.ae', code: 'ACIN02', phone: '+91 99999 99994', country: 'India' },
    { id: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech 3', email: 'info3@aucity.ae', code: 'ACIN03', phone: '+91 99999 99995', country: 'India' },
    { id: 6, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech 4', email: 'info4@aucity.ae', code: 'ACIN04', phone: '+91 99999 99996', country: 'India' },
    { id: 7, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech 5', email: 'info5@aucity.ae', code: 'ACIN05', phone: '+91 99999 99997', country: 'India' },
    { id: 8, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80', name: 'ABC Infotech 6', email: 'info6@aucity.ae', code: 'ACIN06', phone: '+91 99999 99998', country: 'India' },
];

interface CustomersProps {
    setCurrentPage: (page: string) => void;
}

const Customers: React.FC<CustomersProps> = ({ setCurrentPage }) => {
    const handleRowClick = () => {
        setCurrentPage('CustomerDetails');
    };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">Client details</h1>
        <button className="bg-green-500 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-green-600 transition-colors text-sm shadow-sm w-full sm:w-auto">
            Add New
        </button>
      </div>

      <div className="bg-white dark:bg-dark-bg-card rounded-xl shadow-sm overflow-x-auto">
        {/* Desktop Header */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="col-span-4 text-sm font-medium text-gray-600 dark:text-gray-300">Client details</div>
            <div className="col-span-2 text-sm font-medium text-gray-600 dark:text-gray-300">Code</div>
            <div className="col-span-2 text-sm font-medium text-gray-600 dark:text-gray-300">Phone</div>
            <div className="col-span-2 text-sm font-medium text-gray-600 dark:text-gray-300">Country</div>
            <div className="col-span-2 text-sm font-medium text-gray-600 dark:text-gray-300">Actions</div>
        </div>
        
        {/* Client List */}
        <div className="p-4 space-y-4 lg:p-0 lg:space-y-0 lg:divide-y lg:divide-gray-200 lg:dark:divide-gray-700">
            {clientsData.map(client => (
                <React.Fragment key={client.id}>
                    {/* --- Mobile Card --- */}
                    <div 
                        onClick={handleRowClick}
                        className="lg:hidden p-4 bg-white dark:bg-dark-bg-card rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center space-x-3 min-w-0">
                                <img src={client.avatar} alt={client.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                                <div className="min-w-0">
                                    <p className="font-semibold text-gray-900 dark:text-white truncate">{client.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{client.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                                <button className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-500/20 text-yellow-500 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-500/30 transition-colors">
                                    <EditIcon className="w-4 h-4" />
                                </button>
                                <button className="p-2 rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-500/30 transition-colors">
                                    <DeleteIcon className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Code</p>
                                <p className="font-medium text-gray-800 dark:text-gray-200 truncate">{client.code}</p>
                            </div>
                             <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Country</p>
                                <p className="font-medium text-gray-800 dark:text-gray-200 truncate">{client.country}</p>
                            </div>
                            <div className="col-span-2">
                                <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                                <p className="font-medium text-gray-800 dark:text-gray-200 truncate">{client.phone}</p>
                            </div>
                        </div>
                    </div>

                    {/* --- Desktop Row --- */}
                    <div 
                        key={client.id}
                        onClick={handleRowClick}
                        className="hidden lg:grid grid-cols-12 gap-4 items-center px-6 py-3 text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-bg-card/50 transition-colors"
                    >
                        <div className="flex items-center space-x-4 col-span-4 min-w-0">
                            <img src={client.avatar} alt={client.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                            <div className="min-w-0">
                                <p className="font-semibold text-gray-900 dark:text-white truncate">{client.name}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{client.email}</p>
                            </div>
                        </div>
                        <div className="col-span-2 truncate">{client.code}</div>
                        <div className="col-span-2 truncate">{client.phone}</div>
                        <div className="col-span-2 truncate">{client.country}</div>
                        <div className="flex items-center space-x-2 col-span-2" onClick={(e) => e.stopPropagation()}>
                            <button className="p-2 rounded-full bg-yellow-100 dark:bg-yellow-500/20 text-yellow-500 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-500/30 transition-colors">
                                <EditIcon className="w-4 h-4" />
                            </button>
                            <button className="p-2 rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-500/30 transition-colors">
                                <DeleteIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </React.Fragment>
            ))}
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 px-6 py-4 text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
                <span>Rows per page:</span>
                <div className="flex items-center space-x-1 cursor-pointer">
                    <span>8</span>
                    <ChevronDownIcon className="w-4 h-4" />
                </div>
            </div>
            <div>
                1-8 of 1240
            </div>
            <div className="flex items-center space-x-2">
                <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 text-gray-400" disabled>
                    <ChevronLeftIcon className="w-5 h-5" />
                </button>
                 <button className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                    <ChevronRightIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Customers;