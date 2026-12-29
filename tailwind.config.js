/** @type {import('tailwindcss').Config} */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'light-primary': '#00452A',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#1B5E3F',
        'light-on-primary-container': '#93D5AE',
        'light-secondary': '#914C18',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#FDA468',
        'light-on-secondary-container': '#763802',
        'light-tertiary': '#004442',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#005D5B',
        'light-on-tertiary-container': '#89D4D1',
        'light-background': '#F6FBF4',
        'light-on-background': '#181D19',
        'light-surface': '#F6FBF4',
        'light-surface-dim': '#D7DBD5',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F1F5EE',
        'light-surface-container': '#EBEFE9',
        'light-surface-container-high': '#E5E9E3',
        'light-surface-container-highest': '#DFE4DD',
        'light-on-surface': '#181D19',
        'light-on-surface-variant': '#404942',
        'light-outline': '#707972',
        'light-outline-variant': '#BFC9C0',
        'light-inverse-surface': '#2D322D',
        'light-inverse-on-surface': '#EEF2EB',
        'light-inverse-primary': '#93D5AE'
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        full: '9999px'
      },
      fontFamily: {
        display: ['"Gelasio"', 'Georgia', 'serif'],
        headline: ['"Gelasio"', 'Georgia', 'serif'],
        title: ['"PT Sans"', 'system-ui', 'sans-serif'],
        body: ['"PT Sans"', 'system-ui', 'sans-serif'],
        label: ['"PT Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'monospace']
      }
    }
  }
};
