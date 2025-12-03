/**** Tailwind config for React Hooks Studio ****/

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                background: {
                    DEFAULT: '#020817',
                    light: '#f9fafb',
                },
                foreground: {
                    DEFAULT: '#e5e7eb',
                    light: '#020617',
                },
                primary: {
                    DEFAULT: '#4f46e5',
                    foreground: '#f9fafb',
                },
                muted: {
                    DEFAULT: '#111827',
                    light: '#e5e7eb',
                },
                card: '#020817',
                border: '#1f2937',
            },
            borderRadius: {
                xl: '1.25rem',
            },
            boxShadow: {
                soft: '0 18px 45px rgba(15,23,42,0.65)',
            },
        },
    },
    plugins: [],
};
