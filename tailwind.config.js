/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./App.tsx",
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
            },
            colors: {
                brand: {
                    500: '#3b82f6',
                    600: '#2563eb',
                },
                accent: {
                    400: '#60a5fa',
                    500: '#3b82f6',
                },
                support: {
                    400: '#94a3b8',
                    500: '#64748b',
                },
                surface: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                },
                border: {
                    200: '#e2e8f0',
                    300: '#cbd5e1',
                },
                content: {
                    700: '#334155',
                    800: '#1e293b',
                    900: '#0f172a',
                }
            }
        },
    },
    plugins: [],
}