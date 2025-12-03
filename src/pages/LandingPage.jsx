import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button.jsx';
import { Card, CardContent } from '../components/ui/card.jsx';
import { Link } from 'react-router-dom';
import { Zap, SlidersHorizontal, BarChart3, Compass } from 'lucide-react';

export const LandingPage = () => {
    return (
        <div className="space-y-8">
            <section className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
                <div className="space-y-5">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-[11px] text-slate-300"
                    >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                            <Zap className="h-3 w-3" />
                        </span>
                        <span>Hands-on React Hooks learning environment</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.05 }}
                        className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl"
                    >
                        Premium UI Kit that teaches you React Hooks in context.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="max-w-xl text-sm leading-relaxed text-slate-400"
                    >
                        Explore a production-grade dashboard with real-world examples of every essential React hook. Inspect
                        patterns you can paste directly into your own applications.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="flex flex-wrap items-center gap-3"
                    >
                        <Button as={Link} to="/dashboard" size="lg">
                            Open Hooks Studio
                        </Button>
                        <Button as={Link} to="/context" variant="outline" size="lg">
                            Try Context Lab
                        </Button>
                    </motion.div>

                    <div className="mt-3 grid gap-3 text-[11px] text-slate-400 sm:grid-cols-3">
                        <div>
                            <span className="font-medium text-slate-200">Core Hooks</span>
                            <p>useState, useEffect, useContext, useRef, useReducer, useCallback, useMemo.</p>
                        </div>
                        <div>
                            <span className="font-medium text-slate-200">UI Library Ready</span>
                            <p>TailwindCSS, shadcn-inspired components, Framer Motion animations, Recharts analytics.</p>
                        </div>
                        <div>
                            <span className="font-medium text-slate-200">Copy & Paste</span>
                            <p>Clean, documented, and ready to drop into your own production apps.</p>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    className="relative"
                >
                    <Card className="overflow-hidden">
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between text-xs text-slate-400">
                                <span>Hooks Activity Snapshot</span>
                                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-300">
                                    Live-powered demos
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-3 text-xs">
                                <div className="rounded-xl bg-slate-900/80 p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] text-slate-400">State updates</span>
                                        <SlidersHorizontal className="h-3.5 w-3.5 text-sky-300" />
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-slate-50">38k</p>
                                    <p className="text-[10px] text-emerald-400">+12% this session</p>
                                </div>
                                <div className="rounded-xl bg-slate-900/80 p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] text-slate-400">Effects synced</span>
                                        <Compass className="h-3.5 w-3.5 text-indigo-300" />
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-slate-50">2.4k</p>
                                    <p className="text-[10px] text-emerald-400">Zero memory leaks</p>
                                </div>
                                <div className="rounded-xl bg-slate-900/80 p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] text-slate-400">Memo hits</span>
                                        <BarChart3 className="h-3.5 w-3.5 text-emerald-300" />
                                    </div>
                                    <p className="mt-2 text-lg font-semibold text-slate-50">94%</p>
                                    <p className="text-[10px] text-emerald-400">Renders optimized</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </section>

            <section id="hooks" className="grid gap-4 md:grid-cols-3">
                {[
                    {
                        title: 'State & Effects',
                        description: 'Counters, timers, API calls, and derived state patterns.',
                    },
                    {
                        title: 'Context & Refs',
                        description: 'Global theme, focus management, and DOM measurements.',
                    },
                    {
                        title: 'Reducers & Memoization',
                        description: 'Cart logic, list performance, and expensive computations.',
                    },
                ].map((feature) => (
                    <Card key={feature.title}>
                        <CardContent>
                            <h3 className="text-sm font-semibold text-slate-100">{feature.title}</h3>
                            <p className="mt-1 text-xs text-slate-400">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </section>
        </div>
    );
};
