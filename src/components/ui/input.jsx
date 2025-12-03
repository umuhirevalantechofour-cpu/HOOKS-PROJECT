import React from 'react';

export const Input = React.forwardRef(function Input(
    { className = '', ...props },
    ref
) {
    return (
        <input
            ref={ref}
            className={`flex h-10 w-full rounded-lg border border-border bg-slate-950/80 px-3 py-2 text-sm text-slate-100 shadow-sm placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
            {...props}
        />
    );
});
