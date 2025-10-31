import React, { useState, useEffect, useRef } from 'react';
import { Agent } from '../pages/Profile';
import { UploadIcon } from './icons';

interface AddAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (agent: Agent) => void;
  agentToEdit: Agent | null;
}

const InputField: React.FC<{ label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string, required?: boolean }> = ({ label, name, value, onChange, type = 'text', required = false }) => (
    <div className="relative">
        <label className="absolute -top-2 left-3 bg-white dark:bg-dark-bg-card px-1 text-xs text-gray-500 dark:text-gray-400">{label}</label>
        <input 
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            className="w-full px-4 py-3 text-sm bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
    </div>
);

const AddAgentModal: React.FC<AddAgentModalProps> = ({ isOpen, onClose, onSave, agentToEdit }) => {
  const initialFormState = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    contact: '',
    avatar: ''
  };

  const [formData, setFormData] = useState(initialFormState);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
        if (agentToEdit) {
            setFormData({
                firstName: agentToEdit.firstName,
                lastName: agentToEdit.lastName,
                username: agentToEdit.username,
                email: agentToEdit.email,
                contact: agentToEdit.contact,
                avatar: agentToEdit.avatar
            });
            setAvatarPreview(agentToEdit.avatar);
        } else {
            setFormData(initialFormState);
            setAvatarPreview(null);
        }
    }
  }, [agentToEdit, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setAvatarPreview(result);
        setFormData(prev => ({ ...prev, avatar: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const agentData: Agent = {
      ...(agentToEdit || { id: Date.now(), campaigns: 0, status: 'Active' }),
      ...formData,
      avatar: avatarPreview || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=288&h=288&auto=format&fit=crop',
    };
    onSave(agentData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" onClick={onClose}>
      <div className="bg-white dark:bg-dark-bg-card text-light-text dark:text-dark-text rounded-2xl shadow-xl w-full max-w-sm mx-auto p-6" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col items-center text-center space-y-3 mb-6">
            <div onClick={handleAvatarClick} className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar Preview" className="w-20 h-20 rounded-full object-cover" />
              ) : (
                <UploadIcon className="w-8 h-8 text-gray-500 dark:text-gray-400" />
              )}
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload agent image</p>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/png, image/jpeg" className="hidden" />
          </div>

          <div className="space-y-4">
            <InputField label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
            <InputField label="Last Name" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
            <InputField label="Username" name="username" value={formData.username} onChange={handleInputChange} required />
            <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
            <InputField label="Phone Number" name="contact" type="tel" value={formData.contact} onChange={handleInputChange} required />
          </div>
          
          <div className="mt-6 space-y-3">
             <button type="submit" className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 transition-colors">
                {agentToEdit ? 'Save Changes' : 'Add Agent'}
            </button>
            <button type="button" onClick={onClose} className="w-full text-gray-800 dark:text-gray-200 bg-gray-200 hover:bg-gray-300 focus:ring-4 focus:outline-none focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-600 transition-colors">
                Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAgentModal;