import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'regent-red': '#8B0000',
        'regent-gold': '#D4AF37',
        'regent-green': '#006400',
      },
    },
  },
  plugins: [],
}
export default config
