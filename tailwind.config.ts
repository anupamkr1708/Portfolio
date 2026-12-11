import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: 'var(--c-void)',
        deep: 'var(--c-deep)',
        surface: 'var(--c-surface)',
        panel: 'var(--c-panel)',
        border: 'var(--c-border)',
        'border-bright': 'var(--c-border-bright)',
        accent: 'var(--c-accent)',
        accent2: 'var(--c-accent2)',
        'accent-dim': 'var(--c-accent-dim)',
        blue: 'var(--c-blue)',
        teal: 'var(--c-teal)',
        purple: 'var(--c-purple)',
        green: 'var(--c-green)',
        text: 'var(--c-text)',
        muted: 'var(--c-muted)',
        subtle: 'var(--c-subtle)',
        system: 'var(--c-system)',
        'system-dim': 'var(--c-system-dim)',
        signal: 'var(--c-signal)',
      },
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-dm-mono)', 'monospace'],
      },
      spacing: {
        xs: 'var(--spacing-xs)',
        sm: 'var(--spacing-sm)',
        md: 'var(--spacing-md)',
        lg: 'var(--spacing-lg)',
        xl: 'var(--spacing-xl)',
        '2xl': 'var(--spacing-2xl)',
        '3xl': 'var(--spacing-3xl)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
      maxWidth: {
        container: 'var(--container-max)',
        narrow: 'var(--container-narrow)',
      },
      transitionDuration: {
        instant: 'var(--dur-instant)',
        fast: 'var(--dur-fast)',
        base: 'var(--dur-base)',
        slow: 'var(--dur-slow)',
        cinematic: 'var(--dur-cinematic)',
      },
      transitionTimingFunction: {
        out: 'var(--ease-out)',
        emphasized: 'var(--ease-emphasized)',
      },
    },
  },
  plugins: [],
}

export default config
