import React from 'react';
import { Navbar } from './Navbar.jsx';
import { Sidebar } from './Sidebar.jsx';

export const LayoutShell = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 text-slate-50">
            <Navbar />
            <div className="mx-auto flex max-w-6xl gap-4 px-3 pb-10 pt-4 md:px-4">
                <Sidebar />
                <main className="flex-1 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3 shadow-soft md:p-5">
                    {children}
                </main>
            </div>
        </div>
    );
};
