/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    fontSize: {
      'xs': 'var(--font--xs)',
      's': 'var(--font--s)',
      'base': 'var(--font--base)',
      'm': 'var(--font--m)',
      'l': 'var(--font--l)',
      'xl': 'var(--font--xl)',
      '2xl': 'var(--font--2xl)',
      '3xl': 'var(--font--3xl)',
    },

    screens: {
      m: '600px',
      l: '1024px',
      xl: '2000px',
    },

    colors: {
      white: 'var(--white)',
        black: 'var(--black)',

        textPrimary: 'var(--text-primary)',
        textSecondary: 'var(--text-secondary)',
        textMuted: 'var(--text-muted)',

        bgCard: 'var(--bg-card)',
        bgCardSecondary: 'var(--bg-card-secondary)',

        borderCard: 'var(--border-card)',

        shadowLight: 'var(--shadow-light)',
        shadowStrong: 'var(--shadow-strong)',

        indigoLight: 'var(--indigo-light)',
        indigoDark: 'var(--indigo-dark)',

        orangeLight: 'var(--orange-light)',
        orangeDark: 'var(--orange-dark)',

        greenLight: 'var(--green-light)',
        greenDark: 'var(--green-dark)',

        purpleLight: 'var(--purple-light)',
        purpleDark: 'var(--purple-dark)',

        floatWhite: 'var(--float-white)',
        floatGold: 'var(--float-gold)',
        floatRed: 'var(--float-red)',
    },

    zIndex: {
      'auto': 'auto',
      '0': '0',
      '1': '1',
      '2': '2',
      '3': '3',
      '4': '4',
      '5': '5',
      '6': '6',
      '7': '7',
      '8': '8',
      '9': '9',
      '10': '10',
    },

    boxShadow: {
      s: '0 2px 8px rgba(0, 0, 0, 0.05)',
      m: '0 15px 35px rgba(0, 0, 0, 0.1)',
      DEFAULT:'0 15px 35px rgba(0, 0, 0, 0.1)',
      l: '0 20px 60px rgba(0, 0, 0, 0.15)',
      none: 'none',
    },

    extend: {
      spacing: {
        'none': 'var(--spacing-none)',
        '2xs': 'var(--spacing-2xs)',
        'xs': 'var(--spacing-xs)',
        's': 'var(--spacing-s)',
        'm': 'var(--spacing-m)',
        'l': 'var(--spacing-l)',
        'xl': 'var(--spacing-xl)',
        '2xl': 'var(--spacing-2xl)',
        '3xl': 'var(--spacing-3xl)',
        '4xl': 'var(--spacing-4xl)',
        '5xl': 'var(--spacing-5xl)',
      },

      screens: {
        portrait: {
          raw: '(orientation: portrait)', // or raw: '(aspect-ratio < 1)',
        },
        landscape: {
          raw: '(orientation: landscape)',
        },
      },
    },
  },
}
