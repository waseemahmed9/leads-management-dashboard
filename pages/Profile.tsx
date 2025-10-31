import React, { useState, useRef, useEffect } from 'react';
import { MoreVerticalIcon, CheckCircleIcon } from '../components/icons';
import AddAgentModal from '../components/AddAgentModal';
import ConfirmationModal from '../components/ConfirmationModal';

export interface Agent {
  id: number;
  avatar: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  contact: string;
  campaigns: number;
  status: 'Active' | 'Inactive';
}

const initialAgentsData: Agent[] = [
  { id: 1, avatar: 'https://i.pravatar.cc/150?u=1', firstName: 'Esther', lastName: 'Howard', username: 'esther.howard', email: 'esther.h@gmail.com', contact: '+923001234567', campaigns: 3, status: 'Active' },
  { id: 2, avatar: 'https://i.pravatar.cc/150?u=2', firstName: 'John', lastName: 'Doe', username: 'johndoe', email: 'john.doe@example.com', contact: '+1-202-555-0104', campaigns: 5, status: 'Active' },
  { id: 3, avatar: 'https://i.pravatar.cc/150?u=3', firstName: 'Jane', lastName: 'Smith', username: 'janesmith', email: 'jane.smith@example.com', contact: '+1-202-555-0168', campaigns: 2, status: 'Active' },
  { id: 4, avatar: 'https://i.pravatar.cc/150?u=4', firstName: 'Robert', lastName: 'Johnson', username: 'robert.j', email: 'robert.j@mail.com', contact: '+44 20 7946 0958', campaigns: 7, status: 'Active' },
  { id: 5, avatar: 'https://i.pravatar.cc/150?u=5', firstName: 'Emily', lastName: 'Davis', username: 'emily.davis', email: 'emily.d@web.com', contact: '+1-310-555-0182', campaigns: 1, status: 'Active' },
  { id: 6, avatar: 'https://i.pravatar.cc/150?u=6', firstName: 'Michael', lastName: 'Brown', username: 'michael.b', email: 'm.brown@inlook.com', contact: '+1-415-555-0132', campaigns: 4, status: 'Active' },
  { id: 7, avatar: 'https://i.pravatar.cc/150?u=7', firstName: 'Jessica', lastName: 'Wilson', username: 'jess.wilson', email: 'jessica.w@domain.com', contact: '+61 2 9876 5432', campaigns: 6, status: 'Active' },
  { id: 8, avatar: 'https://i.pravatar.cc/150?u=8', firstName: 'David', lastName: 'Martinez', username: 'david.m', email: 'david.m@server.net', contact: '+1-512-555-0145', campaigns: 3, status: 'Active' },
  { id: 9, avatar: 'https://i.pravatar.cc/150?u=9', firstName: 'Sarah', lastName: 'Garcia', username: 'sarah.g', email: 's.garcia@provider.org', contact: '+49 30 1234567', campaigns: 2, status: 'Active' },
  { id: 10, avatar: 'https://i.pravatar.cc/150?u=10', firstName: 'James', lastName: 'Rodriguez', username: 'james.r', email: 'j.rodriguez@me.com', contact: '+81 3-1234-5678', campaigns: 5, status: 'Active' },
];


const AgentRow: React.FC<{ agent: Agent, onEdit: (agent: Agent) => void, onDelete: (id: number) => void }> = ({ agent, onEdit, onDelete }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
    const handleMenuToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        setMenuOpen(prev => !prev);
    };

    const menuItems = (
        <div className="absolute right-0 mt-2 z-10 w-32 bg-white dark:bg-dark-bg-card rounded-md shadow-lg border border-light-border dark:border-dark-border">
            <a href="#" onClick={(e) => { e.preventDefault(); onEdit(agent); setMenuOpen(false); }} className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-dark-border rounded-t-md">Edit</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onDelete(agent.id); setMenuOpen(false); }} className="block px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-dark-border rounded-b-md">Delete</a>
        </div>
    );
    
    return (
        <div ref={menuRef} className={menuOpen ? 'relative z-10' : 'relative'}>
            {/* --- Mobile & Tablet Card View --- */}
            <div className="lg:hidden bg-white dark:bg-dark-bg-card rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <div className="font-medium text-light-text dark:text-dark-text flex items-center space-x-3">
                        <img src={agent.avatar} alt="avatar" className="w-9 h-9 rounded-full object-cover"/>
                        <span>{`${agent.firstName} ${agent.lastName}`}</span>
                    </div>
                    <div className="relative">
                        <button onClick={handleMenuToggle} className="text-light-text-secondary dark:text-dark-text-secondary">
                            <MoreVerticalIcon className="w-5 h-5" />
                        </button>
                        {menuOpen && menuItems}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                    <div>
                        <div className="text-light-text-secondary dark:text-dark-text-secondary mb-1">Email</div>
                        <div className="text-light-text dark:text-dark-text truncate">{agent.email}</div>
                    </div>
                     <div>
                        <div className="text-light-text-secondary dark:text-dark-text-secondary mb-1">Contact</div>
                        <div className="text-light-text dark:text-dark-text">{agent.contact}</div>
                    </div>
                     <div>
                        <div className="text-light-text-secondary dark:text-dark-text-secondary mb-1">Campaigns</div>
                        <div className="text-light-text dark:text-dark-text">{agent.campaigns}</div>
                    </div>
                     <div>
                        <div className="text-light-text-secondary dark:text-dark-text-secondary mb-1">Status</div>
                        <span className="inline-flex items-center text-green-600 dark:text-green-400">
                            <CheckCircleIcon className="w-5 h-5 mr-1.5 text-green-500" />
                            {agent.status}
                        </span>
                    </div>
                </div>
            </div>

            {/* --- Desktop Row View --- */}
            <div className="hidden lg:grid lg:grid-cols-6 lg:gap-4 items-center bg-white dark:bg-dark-bg-card text-sm">
                <div className="px-6 py-4 font-medium text-light-text dark:text-dark-text flex items-center space-x-3">
                    <img src={agent.avatar} alt="avatar" className="w-9 h-9 rounded-full object-cover"/>
                    <span>{`${agent.firstName} ${agent.lastName}`}</span>
                </div>
                <div className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary break-all">{agent.email}</div>
                <div className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">{agent.contact}</div>
                <div className="px-6 py-4 text-light-text-secondary dark:text-dark-text-secondary">{agent.campaigns}</div>
                <div className="px-6 py-4">
                    <span className="inline-flex items-center text-green-600 dark:text-green-400">
                        <CheckCircleIcon className="w-5 h-5 mr-1.5 text-green-500" />
                        {agent.status}
                    </span>
                </div>
                <div className="px-6 py-4 text-right relative">
                    <button onClick={handleMenuToggle} className="text-light-text-secondary dark:text-dark-text-secondary hover:text-light-text dark:hover:text-dark-text">
                        <MoreVerticalIcon className="w-5 h-5" />
                    </button>
                    {menuOpen && <div className="absolute right-8 top-1/2 -translate-y-1/2">{menuItems}</div>}
                </div>
            </div>
        </div>
    );
};


const Profile: React.FC = () => {
    const [agents, setAgents] = useState(initialAgentsData);
    const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
    const [agentToEdit, setAgentToEdit] = useState<Agent | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [agentToDeleteId, setAgentToDeleteId] = useState<number | null>(null);

    const handleOpenAddModal = () => {
        setAgentToEdit(null);
        setIsAddEditModalOpen(true);
    };

    const handleOpenEditModal = (agent: Agent) => {
        setAgentToEdit(agent);
        setIsAddEditModalOpen(true);
    };

    const handleCloseAddEditModal = () => {
        setIsAddEditModalOpen(false);
        setAgentToEdit(null);
    };

    const handleSaveAgent = (savedAgent: Agent) => {
        if (agents.some(agent => agent.id === savedAgent.id)) { // It's an edit
            setAgents(agents.map(agent => agent.id === savedAgent.id ? savedAgent : agent));
        } else { // It's a new agent
            setAgents([savedAgent, ...agents]);
        }
        handleCloseAddEditModal();
    };
    
    const handleOpenDeleteConfirm = (agentId: number) => {
        setAgentToDeleteId(agentId);
        setIsConfirmModalOpen(true);
    };
    
    const handleConfirmDelete = () => {
        if (agentToDeleteId !== null) {
            setAgents(agents.filter(agent => agent.id !== agentToDeleteId));
        }
        setIsConfirmModalOpen(false);
        setAgentToDeleteId(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h1 className="text-2xl sm:text-3xl font-bold text-light-text dark:text-dark-text">Add Agents</h1>
                <button 
                    onClick={handleOpenAddModal}
                    className="bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm shadow"
                >
                    Add Agent
                </button>
            </div>
            
            <div className="w-full">
                <div>
                    {/* Desktop Header */}
                    <div className="hidden lg:grid lg:grid-cols-6 gap-4 px-6 pb-2 text-left text-sm font-semibold text-light-text-secondary dark:text-dark-text-secondary">
                        {['Name', 'Email', 'Contact', 'Campaigns', 'Status', ''].map((header, index) => (
                            <div key={header} className={index === 5 ? 'text-right' : ''}>{header}</div>
                        ))}
                    </div>

                    {/* Agent List */}
                    <div className="space-y-4 lg:space-y-0">
                        {agents.map((agent) => (
                           <AgentRow 
                                key={agent.id} 
                                agent={agent} 
                                onEdit={handleOpenEditModal}
                                onDelete={handleOpenDeleteConfirm}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <AddAgentModal 
                isOpen={isAddEditModalOpen}
                onClose={handleCloseAddEditModal}
                onSave={handleSaveAgent}
                agentToEdit={agentToEdit}
            />

            <ConfirmationModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Agent"
            >
                Are you sure you want to <br/>
                delete this agent?
            </ConfirmationModal>
        </div>
    );
};

export default Profile;