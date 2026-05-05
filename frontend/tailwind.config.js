/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui'],
                display: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
                popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
                primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
                secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
                muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
                accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
                destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                neon: {
                    DEFAULT: '#4FFFA0',
                    hover: '#3AD686',
                    soft: 'rgba(79,255,160,0.15)',
                },
                danger: '#FF453A',
                info: '#0A84FF',
            },
            keyframes: {
                'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
                'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
                'pulse-ring': {
                    '0%': { transform: 'scale(0.9)', opacity: '0.8' },
                    '70%': { transform: 'scale(1.8)', opacity: '0' },
                    '100%': { transform: 'scale(1.8)', opacity: '0' },
                },
                'float-up': {
                    '0%': { transform: 'translateY(8px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                'scan': {
                    '0%, 100%': { transform: 'translateY(0%)' },
                    '50%': { transform: 'translateY(100%)' },
                },
                'shimmer': {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(79,255,160,0.35)' },
                    '50%': { boxShadow: '0 0 45px rgba(79,255,160,0.65)' },
                },
                'danger-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(255,69,58,0.4)' },
                    '50%': { boxShadow: '0 0 60px rgba(255,69,58,0.8)' },
                },
                'waveform': {
                    '0%, 100%': { transform: 'scaleY(0.4)' },
                    '50%': { transform: 'scaleY(1)' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'pulse-ring': 'pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite',
                'float-up': 'float-up 0.5s ease-out forwards',
                'scan': 'scan 2.4s ease-in-out infinite',
                'shimmer': 'shimmer 2.8s linear infinite',
                'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
                'danger-pulse': 'danger-pulse 1.2s ease-in-out infinite',
                'waveform': 'waveform 0.9s ease-in-out infinite',
            },
            backgroundImage: {
                'grid-map': "linear-gradient(rgba(79,255,160,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(79,255,160,0.08) 1px, transparent 1px)",
            },
            backgroundSize: {
                'grid-map': '36px 36px',
            }
        }
    },
    plugins: [require("tailwindcss-animate")],
};
