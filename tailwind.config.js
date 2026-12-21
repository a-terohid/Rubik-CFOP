// Colors are semantic tokens. Their light and dark values live in app/globals.css.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        inset: token('inset'),
        line: token('line'),
        fg: token('fg'),
        muted: token('muted'),
        accent: token('accent'),
        'accent-hover': token('accent-hover'),
        'on-accent': token('on-accent'),
        setup: token('setup'),
        solve: token('solve'),
        danger: token('danger'),
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        raised: 'var(--shadow-raised)',
      },
    },
    container: {
      center: true,
      padding: '2rem',
    },
  },
  plugins: [],
};


export default config;
