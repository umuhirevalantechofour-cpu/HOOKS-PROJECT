import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Layers, Gauge, Palette, Cpu, Database } from 'lucide-react';

const items = [
    {
        label: 'Overview',
        to: '/',
        icon: Layers,
        description: 'Landing, hero, features',
    },
    {
        label: 'Hooks Studio',
        to: '/dashboard',
        icon: Gauge,
        description: 'Interactive hook demos',
    },
    {
        label: 'Context Lab',
        to: '/context',
        icon: Palette,
        description: 'Global theme via useContext',
    },
];

export const Sidebar = () => {
    const location = useLocation();

    return (
        <aside className="hidden w-60 shrink-0 flex-col gap-2 rounded-2xl border border-slate-800/80 bg-slate-950/70 p-3 shadow-soft md:flex">
            <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-slate-500">
                <Cpu className="h-3 w-3" />
                <span>Navigation</span>
            </div>
            <div className="space-y-1 text-sm">
                {items.map((item) => {
                    const active = location.pathname === item.to;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`flex items-center gap-3 rounded-xl border px-2.5 py-2.5 text-left transition-all ${active
                                    ? 'border-slate-600 bg-slate-900/90 text-slate-50 shadow-sm'
                                    : 'border-transparent text-slate-400 hover:border-slate-700 hover:bg-slate-900/60 hover:text-slate-100'
                                }`}
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900/70">
                                <Icon className="h-4 w-4" />
                            </span>
                            <span className="flex flex-col">
                                <span className="text-xs font-medium">{item.label}</span>
                                <span className="text-[10px] text-slate-500">{item.description}</span>
                            </span>
                        </Link>
                    );
                })}
            </div>
            <div className="mt-3 rounded-xl border border-dashed border-slate-700/80 bg-slate-950/60 p-3 text-[11px] text-slate-400">
                <div className="mb-1 flex items-center gap-2 font-medium text-slate-200">
                    <Database className="h-3.5 w-3.5" />
                    <span>Hooks covered</span>
                </div>
                <p>useState, useEffect, useContext, useRef, useReducer, useCallback, useMemo, custom hooks.</p>
            </div>
        </aside>
    );
};
