/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#0a0f1d',
        surface: {
          DEFAULT: '#111827',
          light: '#1e293b',
          card: '#131e33',
          cardHover: '#1a2942',
          border: '#1e2d4a',
        },
        risk: {
          safe: '#10b981',      // Green - Safe / Low Risk
          moderate: '#f59e0b',  // Yellow - Moderate Risk
          high: '#f97316',      // Orange - High Risk
          critical: '#ef4444',  // Red - Critical Risk
        },
        tech: {
          cyan: '#06b6d4',
          blue: '#3b82f6',
          purple: '#8b5cf6',
          indigo: '#6366f1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-safe': '0 0 15px -3px rgba(16, 185, 129, 0.3)',
        'glow-warning': '0 0 15px -3px rgba(245, 158, 11, 0.3)',
        'glow-danger': '0 0 15px -3px rgba(239, 68, 68, 0.4)',
        'glow-cyan': '0 0 15px -3px rgba(6, 182, 212, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      }
    },
  },
  plugins: [],
}
