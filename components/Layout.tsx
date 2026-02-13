
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path === '/properties') return 'Properties Management';
    if (path === '/properties/add') return 'Add New Property';
    if (path.includes('/properties/edit')) return 'Edit Property';
    if (path === '/leads') return 'Customer Leads';
    return 'EstatePro Admin';
  };

  return (
    <div className="min-h-screen flex text-slate-900">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <main className="flex-1 lg:ml-72 flex flex-col min-h-screen bg-slate-50">
        <Header setIsOpen={setIsSidebarOpen} title={getPageTitle()} />
        <div className="flex-1 p-6 sm:p-8 lg:p-10 max-w-[1440px] mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
