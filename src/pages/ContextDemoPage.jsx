import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { SunMedium, MoonStar } from 'lucide-react';

export const ContextDemoPage = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-lg font-semibold text-slate-50">Context Lab</h1>
                    <p className="text-xs text-slate-400">
                        A tiny design system powered by <code>useContext</code> and a global theme provider.
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={toggleTheme}>
                    {theme === 'dark' ? (
                        <span className="flex items-center gap-2 text-[11px]">
                            <SunMedium className="h-3.5 w-3.5 text-amber-300" />
                            Switch to light
                        </span>
                    ) : (
                        <span className="flex items-center gap-2 text-[11px]">
                            <MoonStar className="h-3.5 w-3.5 text-sky-300" />
                            Switch to dark
                        </span>
                    )}
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <div>
                            <CardTitle>Theming with useContext</CardTitle>
                            <CardDescription>
                                The entire application shell responds to context changes without prop drilling.
                            </CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs text-slate-400">
                        <p>
                            The <code>ThemeProvider</code> sits at the root of the app and exposes the current theme plus a
                            <code>toggleTheme</code> function via <code>useContext</code>. Components like the navbar, sidebar, and
                            these cards use the same context value.
                        </p>
                        <p>
                            Try toggling the theme above and notice how shadows, borders, and background layers adapt instantly
                            without having to thread props through the tree.
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Context Snapshot</CardTitle>
                        <CardDescription>Current theme value from context.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs">
                        <p>
                            Active theme:{' '}
                            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[11px] text-emerald-300">{theme}</span>
                        </p>
                        <p className="text-slate-500">
                            Anywhere in the tree can call <code>useTheme()</code> to access this value and keep UI consistent.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
