import tailwindAnimate from 'tailwindcss-animate';

export default {
    content: [
        './index.html',
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './src/**/*.{ts,tsx}',
        './node_modules/streamdown/dist/**/*.js'
    ],
    prefix: '',
    theme: {
        extend: {
            colors: {
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: "hsl(var(--primary))",
                secondary: "hsl(var(--secondary))",
                danger: "hsl(var(--danger))",
                panel: "hsl(var(--panel))",
                border: 'hsl(var(--border))',
            },
            borderRadius: {
                DEFAULT: "var(--radius)",
            }
        }
    },
    plugins: [tailwindAnimate]
};
