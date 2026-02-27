import React from 'react';
import Sidebar from './Sidebar';
import SmartAssistant from './SmartAssistant';

const Layout = ({ children, onNavigate, activePage }) => {
    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-[#060606] text-slate-900 dark:text-white font-sans selection:bg-blue-500/30 selection:text-blue-200 transition-colors duration-300">
            <Sidebar onNavigate={onNavigate} activePage={activePage} />
            <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
                <div className="max-w-7xl mx-auto h-full">
                    {children}
                </div>
            </main>
            <SmartAssistant />
        </div>
    );
};

export default Layout;
