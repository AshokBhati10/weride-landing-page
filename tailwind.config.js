// Ember palette from app/src/theme/palettes.ts, matched to the current iPhone screens.
export const brand = {
  paper: '#F5F2EC',
  card: '#FFFFFF',
  ink: '#141414',
  muted: '#4F4C46',
  line: '#E2DDD3',
  asphalt: '#0A0A0A',
  'asphalt-card': '#1A1A1A',
  'asphalt-line': '#3A3A3A',
  'on-dark': '#F0F0F0',
  'muted-dark': '#B4B4B4',
  accent: '#FF4D00',
  'on-accent': '#140A05',
};

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: brand,
      fontFamily: { overpass: ['Overpass', 'system-ui', 'sans-serif'] },
      boxShadow: {
        rest: '0 4px 16px rgb(20 20 20 / 8%)',
        raised: '0 10px 26px rgb(20 20 20 / 15%)',
      },
      borderRadius: { action: '10px', panel: '14px' },
      screens: { nav: '700px', journey: '900px' },
    },
  },
};
