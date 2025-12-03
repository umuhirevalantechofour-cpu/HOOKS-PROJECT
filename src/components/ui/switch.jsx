import React from 'react';

export const Switch = ({ checked, onCheckedChange }) => {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 ${checked ? 'bg-primary border-primary' : 'bg-slate-800 border-slate-700'
                }`}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-1'
                    }`}
            />
        </button>
    );
};
