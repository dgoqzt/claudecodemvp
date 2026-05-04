import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#191919',
        gold: '#C9A84C',
        'gold-light': '#E8C96E',
      },
    },
  },
  plugins: [],
}

export default config
