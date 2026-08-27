/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── Aurora Dark Canvas ─────────────────────── */
        dark: {
          DEFAULT: '#09090B',       // zinc-950 — deepest background
          100: '#18181B',           // zinc-900 — card surfaces
          200: '#27272A',           // zinc-800 — elevated / borders
          300: '#3F3F46',           // zinc-700 — subtle borders
          400: '#52525B',           // zinc-600 — disabled text
          500: '#71717A',           // zinc-500 — placeholder text
        },
        /* ── Surface system (solid, not glass) ─────── */
        surface: {
          DEFAULT: '#18181B',
          light: '#1E1E22',
          border: '#27272A',
          hover: '#2A2A2F',
          active: '#323238',
        },
        /* ── Primary: Violet ───────────────────────── */
        accent: {
          DEFAULT: '#8B5CF6',       // Violet-500
          light: '#A78BFA',         // Violet-400
          dark: '#7C3AED',          // Violet-600
          deeper: '#6D28D9',        // Violet-700
          soft: 'rgba(139,92,246,0.12)',
          glow: 'rgba(139,92,246,0.35)',
        },
        /* ── Secondary: Rose ───────────────────────── */
        rose: {
          DEFAULT: '#F43F5E',       // Rose-500
          light: '#FB7185',         // Rose-400
          dark: '#E11D48',          // Rose-600
          soft: 'rgba(244,63,94,0.12)',
        },
        /* ── Warm Accent: Amber ────────────────────── */
        amber: {
          DEFAULT: '#F59E0B',       // Amber-500
          light: '#FBBF24',         // Amber-400
          dark: '#D97706',          // Amber-600
          soft: 'rgba(245,158,11,0.12)',
        },
        /* ── Success: Emerald ──────────────────────── */
        emerald: {
          DEFAULT: '#10B981',       // Emerald-500
          light: '#34D399',         // Emerald-400
          dark: '#059669',          // Emerald-600
          soft: 'rgba(16,185,129,0.12)',
        },
        /* ── Info: Sky ─────────────────────────────── */
        sky: {
          DEFAULT: '#0EA5E9',
          light: '#38BDF8',
          soft: 'rgba(14,165,233,0.12)',
        },
        /* ── Danger ────────────────────────────────── */
        danger: {
          DEFAULT: '#EF4444',       // Red-500
          soft: 'rgba(239,68,68,0.12)',
        },
        /* ── Warning ───────────────────────────────── */
        warn: {
          DEFAULT: '#F59E0B',
          soft: 'rgba(245,158,11,0.12)',
        },
        /* ── Typography ────────────────────────────── */
        luminous: '#FAFAFA',        // zinc-50 — primary text
        muted: '#A1A1AA',           // zinc-400 — muted labels
        dim: '#71717A',             // zinc-500 — softer text
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['2rem', { lineHeight: '2.25rem', letterSpacing: '-0.025em' }],
        'metric': ['1.75rem', { lineHeight: '2rem', letterSpacing: '-0.02em' }],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0,0,0,0.4)',
        'surface': '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        'surface-hover': '0 4px 12px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
        'elevated': '0 8px 24px rgba(0,0,0,0.5), 0 4px 8px rgba(0,0,0,0.3)',
        'glow-violet': '0 0 20px rgba(139,92,246,0.25), 0 0 60px rgba(139,92,246,0.08)',
        'glow-rose': '0 0 20px rgba(244,63,94,0.25), 0 0 60px rgba(244,63,94,0.08)',
        'glow-amber': '0 0 20px rgba(245,158,11,0.25), 0 0 60px rgba(245,158,11,0.08)',
        'glow-emerald': '0 0 20px rgba(16,185,129,0.25), 0 0 60px rgba(16,185,129,0.08)',
      },
      backgroundImage: {
        'gradient-aurora': 'linear-gradient(135deg, #8B5CF6, #F43F5E)',
        'gradient-warm': 'linear-gradient(135deg, #F59E0B, #F43F5E)',
        'gradient-cool': 'linear-gradient(135deg, #8B5CF6, #0EA5E9)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'rise': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 8px rgba(139,92,246,0.3)' },
          '50%': { opacity: '0.7', boxShadow: '0 0 20px rgba(139,92,246,0.5)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'rise': 'rise 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
        'slide-down': 'slide-down 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
        'scale-in': 'scale-in 0.2s cubic-bezier(0.16, 1, 0.3, 1) both',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 4s ease infinite',
      },
    },
  },
  plugins: [],
};
