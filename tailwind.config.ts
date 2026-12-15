import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070a12',
        panel: 'rgba(12, 17, 31, 0.72)',
        line: 'rgba(166, 184, 255, 0.14)',
        'line-strong': 'rgba(166, 184, 255, 0.32)',
        bone: '#e9ecf4',
        muted: '#a3acc2',
        dim: '#7b84a0',
        iris: '#9aaaff',
        ember: '#ffb067',
      },
      fontFamily: {
        serif: ['"Newsreader Variable"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
}

export default config
