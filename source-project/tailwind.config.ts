import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // High contrast mode colors
        'hc-bg': '#000000',
        'hc-text': '#ffffff',
        'hc-link': '#ffff00',
        'hc-focus': '#00ff00',
        'hc-error': '#ff0000',
        'hc-success': '#00ff00',
      },
      animation: {
        'focus-ring': 'focus-ring 0.2s ease-in-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'focus-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(59, 130, 246, 0.5)' },
          '100%': { boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.5)' },
        },
      },
    },
  },
  plugins: [],
}

export default config 