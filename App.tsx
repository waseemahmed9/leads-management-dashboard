import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Profile from './pages/Profile';
import Customers from './pages/Customers';
import CustomerDetails from './pages/CustomerDetails';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Customers');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Properties':
        return <Properties />;
      case 'Profile':
        return <Profile />;
      case 'Customers':
        return <Customers setCurrentPage={setCurrentPage} />;
      case 'CustomerDetails':
        return <CustomerDetails setCurrentPage={setCurrentPage} />;
      // Add other pages here
      default:
        return <Customers setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex min-h-screen font-sans text-light-text dark:text-dark-text lg:h-screen lg:overflow-hidden">
      <Sidebar 
        mobileOpen={mobileSidebarOpen} 
        setMobileOpen={setMobileSidebarOpen} 
        theme={theme} 
        setTheme={setTheme}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <div className="flex-1 flex flex-col lg:overflow-y-auto">
        <Header setMobileSidebarOpen={setMobileSidebarOpen} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-light-bg dark:bg-dark-bg">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default App;