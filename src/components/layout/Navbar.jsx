import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';
import { Button } from '../ui/button.jsx';
import { Switch } from '../ui/switch.jsx';
import { SunMedium, MoonStar, Sparkles } from 'lucide-react';

export const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    const links = [
        { to: '/', label: 'Overview' },
        { to: '/dashboard', label: 'Hooks Studio' },
        { to: '/context', label: 'Context Lab' },
    ];

    return (
        <header className="sticky top-0 z-30 border-b border-border/60 bg-slate-950/80 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary via-indigo-500 to-sky-400 shadow-soft">
                        <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-sm font-semibold tracking-tight text-slate-50">
                                React Hooks Studio
                            </span>
                            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300 border border-emerald-500/30">
                                Premium UI Kit
                            </span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                            Learn the essential React hooks through beautiful, interactive demos.
                        </p>
                    </div>
                </div>

                <nav className="hidden items-center gap-3 md:flex">
                    {links.map((link) => {
                        const active = location.pathname === link.to;
                        return (
                            <Link key={link.to} to={link.to} className="text-xs font-medium">
                                <span
                                    className={`rounded-full px-3 py-1 transition-colors ${active
                                            ? 'bg-slate-900 text-slate-50 border border-slate-700 shadow-sm'
                                            : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                                        }`}
                                >
                                    {link.label}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-border/60 bg-slate-950/60 px-3 py-1.5">
                        <SunMedium className="h-3.5 w-3.5 text-amber-300" />
                        <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
                        <MoonStar className="h-3.5 w-3.5 text-sky-300" />
                    </div>
                    <Button as="a" href="#hooks" size="sm" variant="outline" className="hidden sm:inline-flex">
                        Open Hooks Studio
                    </Button>
                </div>
            </div>
        </header>
    );
};
