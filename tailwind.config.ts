import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F7E8D8',
        coffee: '#351B12',
        sage: '#7FA895',
        sand: '#E7C59F',
      },
    },
  },
  plugins: [],
};

export default config;
