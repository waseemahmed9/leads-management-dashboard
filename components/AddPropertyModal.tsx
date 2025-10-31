import React from 'react';
import { UploadIcon } from './icons';

interface AddPropertyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InputField: React.FC<{ label: string; value: string; className?: string }> = ({ label, value, className }) => (
    <div className={`relative ${className}`}>
        <label className="absolute -top-2 left-3 bg-white dark:bg-dark-bg-card px-1 text-xs text-gray-500 dark:text-gray-400">{label}</label>
        <input 
            type="text" 
            defaultValue={value}
            className="w-full px-4 py-3 text-sm bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
    </div>
);


const AddPropertyModal: React.FC<AddPropertyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-dark-bg-card text-light-text dark:text-dark-text rounded-2xl shadow-xl w-full max-w-sm mx-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center space-y-3 mb-6">
            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition">
                <UploadIcon className="w-8 h-8 text-gray-500 dark:text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Upload property images</p>
        </div>

        <div className="space-y-4">
            <InputField label="Property Name" value="Rifqi Arkaan" />
            <InputField label="Property Type" value="Flat" />
            <InputField label="Address" value="Xyz, 123 New City Lahore" />
            <InputField label="Price Range" value="700$ - 1000$" />
            <InputField label="City" value="Lahore" />
        </div>
      </div>
    </div>
  );
};

export default AddPropertyModal;