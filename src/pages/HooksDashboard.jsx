import React, { useState, useEffect, useRef, useReducer, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { useFetch } from '../hooks/useFetch.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { Activity, Clock3, ListTodo, RefreshCcw, Search, ShoppingCart } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const initialCart = {
    items: [],
};

function cartReducer(state, action) {
    switch (action.type) {
        case 'add':
            return {
                ...state,
                items: [...state.items, { id: Date.now(), name: action.name, price: action.price }],
            };
        case 'remove':
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.id),
            };
        case 'clear':
            return initialCart;
        default:
            return state;
    }
}

export const HooksDashboard = () => {
    const [counter, setCounter] = useState(0); // useState
    const [query, setQuery] = useState('react');
    const [tick, setTick] = useState(0);
    const [cartState, dispatch] = useReducer(cartReducer, initialCart); // useReducer
    const inputRef = useRef(null); // useRef for focus
    const measureRef = useRef(null); // useRef for DOM measure
    const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });
    const [notes, setNotes] = useLocalStorage('hooks-notes', ''); // custom hook
    const { data, loading } = useFetch(
        `https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}&hitsPerPage=5`,
        {}
    ); // useEffect within custom hook

    // useEffect: timer
    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), 1000);
        return () => clearInterval(id);
    }, []);

    // useEffect: measure DOM element when layout changes
    useEffect(() => {
        if (measureRef.current) {
            const rect = measureRef.current.getBoundingClientRect();
            setBoxSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
        }
    }, [counter]);

    // useCallback: memoized handlers for list
    const handleAddCart = useCallback(() => {
        const price = Number((Math.random() * 90 + 10).toFixed(2));
        dispatch({ type: 'add', name: `Hook pattern #${cartState.items.length + 1}`, price });
    }, [cartState.items.length]);

    const handleRemoveItem = useCallback((id) => {
        dispatch({ type: 'remove', id });
    }, []);

    // useMemo: expensive derived value
    const cartTotal = useMemo(
        () => cartState.items.reduce((sum, item) => sum + item.price, 0).toFixed(2),
        [cartState.items]
    );

    const chartData = useMemo(
        () =>
            cartState.items.map((item, index) => ({
                label: `Item ${index + 1}`,
                value: item.price,
            })),
        [cartState.items]
    );

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-lg font-semibold text-slate-50">Hooks Studio</h1>
                    <p className="text-xs text-slate-400">
                        Explore each essential React hook in a realistic, production-grade dashboard.
                    </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <Clock3 className="h-3.5 w-3.5" />
                    <span>Ticking timer:</span>
                    <span className="rounded-full bg-slate-900 px-2 py-0.5 text-emerald-300">{tick}s</span>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {/* useState + useRef + DOM measure */}
                <Card ref={measureRef}>
                    <CardHeader>
                        <div>
                            <CardTitle>State & Refs</CardTitle>
                            <CardDescription>Increment counters, focus inputs, and measure layout.</CardDescription>
                        </div>
                        <Activity className="h-4 w-4 text-sky-300" />
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-3">
                            <Button size="sm" onClick={() => setCounter((c) => c + 1)}>
                                +1
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setCounter(0)}>
                                Reset
                            </Button>
                            <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-200">
                                Count: <span className="font-semibold text-emerald-300">{counter}</span>
                            </span>
                        </div>
                        <div className="space-y-1 text-xs text-slate-400">
                            <p>
                                The entire card is measured using a ref. Resize the window or increment the counter to see updated
                                dimensions.
                            </p>
                            <p>
                                Width: <span className="text-emerald-300">{boxSize.width}px</span> · Height:{' '}
                                <span className="text-emerald-300">{boxSize.height}px</span>
                            </p>
                        </div>
                        <div className="space-y-1 text-xs">
                            <label className="text-slate-400">Focus playground</label>
                            <div className="flex gap-2">
                                <Input ref={inputRef} placeholder="Click the button to focus me" />
                                <Button size="sm" variant="outline" onClick={() => inputRef.current?.focus()}>
                                    Focus
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* useEffect + custom hook useFetch */}
                <Card>
                    <CardHeader>
                        <div>
                            <CardTitle>Effects & Data Fetching</CardTitle>
                            <CardDescription>Debounced network requests using useEffect under the hood.</CardDescription>
                        </div>
                        <Search className="h-4 w-4 text-emerald-300" />
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs">
                        <div className="space-y-1">
                            <label className="text-slate-400">Search Hacker News</label>
                            <Input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="react hooks, tailwind, vite..."
                            />
                        </div>
                        <p className="text-slate-500">
                            The <code>useFetch</code> custom hook wraps <code>useEffect</code> to perform API calls and manage
                            loading/error state.
                        </p>
                        <div className="mt-2 max-h-40 space-y-1 overflow-auto rounded-xl border border-slate-800 bg-slate-950/70 p-2">
                            {loading && <p className="text-slate-400">Loading results…</p>}
                            {!loading && data?.hits?.length === 0 && <p className="text-slate-500">No results found.</p>}
                            {!loading &&
                                data?.hits?.map((hit) => (
                                    <a
                                        key={hit.objectID}
                                        href={hit.url || '#'}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="block rounded-lg px-2 py-1 hover:bg-slate-900/80"
                                    >
                                        <p className="text-[11px] font-medium text-slate-100">{hit.title || 'Untitled story'}</p>
                                        <p className="text-[10px] text-slate-500">{hit.author}</p>
                                    </a>
                                ))}
                        </div>
                    </CardContent>
                </Card>

                {/* useReducer + useMemo + useCallback + Recharts */}
                <Card>
                    <CardHeader>
                        <div>
                            <CardTitle>Reducer Cart & Analytics</CardTitle>
                            <CardDescription>Centralized state transitions with memoized computations.</CardDescription>
                        </div>
                        <ShoppingCart className="h-4 w-4 text-amber-300" />
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs">
                        <div className="flex flex-wrap items-center gap-2">
                            <Button size="sm" onClick={handleAddCart}>
                                Add pattern
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => dispatch({ type: 'clear' })}>
                                Clear
                            </Button>
                            <span className="ml-auto rounded-full bg-slate-900 px-3 py-1 text-[11px] text-slate-300">
                                Total: <span className="font-semibold text-emerald-300">${cartTotal}</span>
                            </span>
                        </div>
                        <div className="h-32 overflow-hidden rounded-xl bg-slate-950/70">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="value" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#22c55e" stopOpacity={0.05} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="label" hide />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#020617',
                                            border: '1px solid #1e293b',
                                            borderRadius: 12,
                                            fontSize: 11,
                                        }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#22c55e" fill="url(#value)" strokeWidth={2} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <ul className="max-h-28 space-y-1 overflow-auto rounded-xl border border-slate-800/80 bg-slate-950/70 p-2">
                            {cartState.items.map((item) => (
                                <li key={item.id} className="flex items-center justify-between gap-2">
                                    <span className="truncate text-[11px] text-slate-200">{item.name}</span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-[11px] text-emerald-300">${item.price.toFixed(2)}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveItem(item.id)}
                                            className="text-[10px] text-slate-500 hover:text-red-300"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {cartState.items.length === 0 && (
                                <li className="text-[11px] text-slate-500">No items yet. Add a pattern to see analytics.</li>
                            )}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-[2fr_minmax(0,1.5fr)]">
                {/* useMemo explanation + notes saved via useLocalStorage */}
                <Card>
                    <CardHeader>
                        <div>
                            <CardTitle>Memoization & Performance</CardTitle>
                            <CardDescription>useMemo and useCallback keep renders predictable.</CardDescription>
                        </div>
                        <RefreshCcw className="h-4 w-4 text-sky-300" />
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs text-slate-400">
                        <p>
                            <code>useCallback</code> keeps the cart handlers stable so that deep child components don&apos;t re-render
                            unnecessarily. <code>useMemo</code> derives the total and chart data only when dependencies change.
                        </p>
                        <p>
                            Try adding and removing items while keeping an eye on the chart and total – this mirrors how real-world
                            dashboards avoid expensive recalculations.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div>
                            <CardTitle>Sticky Notes (Custom Hook)</CardTitle>
                            <CardDescription>Notes are persisted to localStorage via useLocalStorage.</CardDescription>
                        </div>
                        <ListTodo className="h-4 w-4 text-violet-300" />
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs">
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Write down things you want to remember about these patterns…"
                            className="min-h-[110px] w-full rounded-xl border border-slate-800 bg-slate-950/80 p-2 text-[11px] text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                        />
                        <p className="text-[11px] text-slate-500">
                            This component doesn&apos;t know anything about <code>localStorage</code> – the custom hook abstracts it away.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
