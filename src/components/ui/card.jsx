import React from 'react';

export const Card = ({ className = '', children, ...props }) => (
    <div
        className={`rounded-2xl border border-border/60 bg-gradient-to-b from-slate-900/80 via-slate-950/90 to-slate-950/95 shadow-soft backdrop-blur-sm ${className}`}
        {...props}
    >
        {children}
    </div>
);

export const CardHeader = ({ className = '', children }) => (
    <div className={`px-5 pt-4 pb-2 flex items-center justify-between gap-3 ${className}`}>{children}</div>
);

export const CardTitle = ({ className = '', children }) => (
    <h3 className={`text-sm font-semibold tracking-tight text-slate-100 ${className}`}>{children}</h3>
);

export const CardDescription = ({ className = '', children }) => (
    <p className={`text-xs text-slate-400 ${className}`}>{children}</p>
);

export const CardContent = ({ className = '', children }) => (
    <div className={`px-5 pb-4 pt-2 text-sm text-slate-200 ${className}`}>{children}</div>
);
