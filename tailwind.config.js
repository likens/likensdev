/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./*.html",
    "./partials.js",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    // In em, so larger browser text also switches to the roomier small-screen layout
    screens: {
      sm: '40em',
      md: '48em',
      lg: '64em',
      xl: '80em',
      '2xl': '96em',
    },
    extend: {
      colors: {
        // Both pass WCAG AAA (7:1) on black
        soft: '#d0d0d0',
        mute: '#a3a3a3',
      },
      letterSpacing: {
        tightest: '-.075em',
      },
      fontSize: {
        xxs: '0.6rem',
        // Fluid sizes mix rem and vw, and never grow past 2.5x their minimum,
        // so text still reaches 200% with browser zoom (WCAG 1.4.4)
        section: ['clamp(1.75rem, 1.6rem + .6vw, 2.125rem)', '1.1'],
        lead: ['clamp(1.5rem, 1.25rem + .85vw, 2rem)', '1.4'],
        statement: ['clamp(1.6875rem, 1.4rem + 1.25vw, 2.5rem)', '1.2'],
        title: ['clamp(1.875rem, 1.2rem + 3vw, 3.75rem)', '1'],
        headline: ['clamp(2.375rem, 1.3rem + 5vw, 5.75rem)', '1'],
        display: ['clamp(2.75rem, 1.6rem + 5.2vw, 6.25rem)', '.95'],
      },
      spacing: {
        gutter: 'clamp(1rem, 5vw, 4.5rem)',
        section: 'clamp(4.25rem, 8.4vw, 7.5rem)',
      },
      maxWidth: {
        // About 80 characters (WCAG 1.4.8)
        measure: '40rem',
      },
      skew: {
        slash: '13.5deg',
      },
    }
  },
  plugins: [],
}
