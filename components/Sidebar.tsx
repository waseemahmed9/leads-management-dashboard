import React from 'react';
import { HomeIcon, PropertiesIcon, GrAnalyticsIcon, WalletIcon, ProfileIcon, SettingsIcon, SunIcon, MoonIcon, ChevronRightIcon, LogoIcon, TbLayoutSidebarLeftCollapseIcon, UsersIcon, ShoppingBagIcon } from './icons';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  theme: 'light' | 'dark';
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
  currentPage: string;
  setCurrentPage: React.Dispatch<React.SetStateAction<string>>;
}

const navItems = [
  { name: 'Dashboard', icon: HomeIcon },
  { name: 'Properties', icon: ShoppingBagIcon },
  { name: 'Sales Analytics', icon: GrAnalyticsIcon },
  { name: 'Income', icon: WalletIcon },
  { name: 'Profile', icon: ProfileIcon },
  { name: 'Customers', icon: UsersIcon },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen, theme, setTheme, currentPage, setCurrentPage }) => {

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full p-4">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center space-x-2">
          <div className="bg-primary text-white rounded-lg w-10 h-10 flex items-center justify-center p-2">
            <LogoIcon className="w-full h-full" />
          </div>
        </div>
        <button className="text-primary dark:text-primary-light p-1 rounded-md hover:bg-gray-100 dark:hover:bg-dark-border lg:hidden xl:inline">
            <TbLayoutSidebarLeftCollapseIcon className="w-7 h-7" />
        </button>
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setCurrentPage(item.name)}
            className={`flex items-center w-full py-2 px-4 rounded-lg transition-colors duration-200 text-left ${
              currentPage === item.name
                ? 'bg-primary-bg text-primary dark:bg-primary dark:text-white'
                : 'hover:bg-gray-100 dark:hover:bg-dark-bg-card'
            }`}
          >
            <item.icon className={`w-6 h-6 ${currentPage === item.name ? 'text-primary dark:text-white' : 'text-light-text-secondary dark:text-dark-text-secondary'}`} />
            <span className="ml-4 font-medium text-sm lg:hidden xl:inline">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto">
        <a
          href="#"
          className="flex items-center py-2 px-4 rounded-lg transition-colors duration-200 hover:bg-gray-100 dark:hover:bg-dark-bg-card"
        >
          <SettingsIcon className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
          <span className="ml-4 font-medium text-sm flex-1 lg:hidden xl:inline">Settings</span>
          <ChevronRightIcon className="w-5 h-5 lg:hidden xl:inline text-light-text-secondary dark:text-dark-text-secondary" />
        </a>

        <div className="flex items-center justify-center p-2 mt-4 bg-gray-100 dark:bg-dark-bg-card rounded-lg">
          <button
            onClick={() => handleThemeChange('light')}
            className={`flex-1 flex items-center justify-center p-2 rounded-md transition-colors duration-200 ${
              theme === 'light' ? 'bg-white shadow dark:bg-dark-bg' : ''
            }`}
          >
            <SunIcon className="w-5 h-5" />
            <span className={`ml-2 text-sm font-semibold lg:hidden xl:inline ${theme === 'light' ? 'text-primary' : ''}`}>Light</span>
          </button>
          <button
            onClick={() => handleThemeChange('dark')}
            className={`flex-1 flex items-center justify-center p-2 rounded-md transition-colors duration-200 ${
              theme === 'dark' ? 'bg-white shadow dark:bg-dark-bg' : ''
            }`}
          >
            <MoonIcon className="w-5 h-5" />
            <span className={`ml-2 text-sm font-semibold lg:hidden xl:inline ${theme === 'dark' ? 'text-primary' : ''}`}>Dark</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black bg-opacity-30 transition-opacity lg:hidden ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
      ></div>

      {/* Unified Sidebar */}
      <aside
         className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-dark-bg-card border-r border-light-border dark:border-dark-border transform transition-all duration-300 ease-in-out 
         lg:relative lg:translate-x-0 lg:flex-shrink-0 lg:w-20 xl:w-64 
         ${ mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0' }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;