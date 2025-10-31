import React from 'react';
import { MenuIcon, SearchIcon, MailIcon, BellIcon, ChevronDownIcon } from './icons';

interface HeaderProps {
  setMobileSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Header: React.FC<HeaderProps> = ({ setMobileSidebarOpen }) => {
  return (
    <header className="flex-shrink-0 bg-white dark:bg-dark-bg-card border-b border-light-border dark:border-dark-border">
      <div className="flex items-center justify-between p-4">
        {/* Left section: Search bar and mobile menu toggle */}
        <div className="flex items-center">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="lg:hidden text-light-text-secondary dark:text-dark-text-secondary mr-4"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
          <div className="relative hidden lg:block">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <SearchIcon className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search Product or name"
              className="w-full md:w-80 pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-bg border border-gray-200 dark:border-dark-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary text-sm"
            />
          </div>
        </div>

        {/* Right section: Actions and User Profile */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button className="p-2 rounded-lg text-light-text-secondary dark:text-dark-text-secondary border border-light-border dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-border">
            <MailIcon className="w-6 h-6" />
          </button>
          <button className="p-2 rounded-lg text-light-text-secondary dark:text-dark-text-secondary border border-light-border dark:border-dark-border hover:bg-gray-100 dark:hover:bg-dark-border">
            <BellIcon className="w-6 h-6" />
          </button>

          <div className="flex items-center space-x-3 cursor-pointer">
            <img 
                className="w-9 h-9 rounded-full object-cover" 
                src="https://i.pravatar.cc/40?u=rifqi"
                alt="User avatar" 
            />
            <div className="hidden sm:flex items-center space-x-1">
                <span className="font-semibold text-sm text-light-text dark:text-dark-text">Rifqi Arkaanul</span>
                <ChevronDownIcon className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;