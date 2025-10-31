import React from 'react';
import { CloseIcon } from './icons';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div 
        className="bg-white dark:bg-dark-bg-card text-light-text dark:text-dark-text rounded-2xl shadow-xl w-full max-w-xs mx-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                <CloseIcon className="w-6 h-6" />
            </button>
        </div>

        <div className="mb-6 text-center text-md text-light-text dark:text-dark-text">
            {children}
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button 
                type="button" 
                onClick={onClose} 
                className="w-full text-gray-800 dark:text-gray-200 bg-gray-300 hover:bg-gray-400/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
            >
                Cancel
            </button>
            <button 
                type="button" 
                onClick={onConfirm} 
                className="w-full text-white bg-slate-800 hover:bg-slate-900 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-slate-700 dark:hover:bg-slate-800 transition-colors"
            >
                Confirm
            </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;