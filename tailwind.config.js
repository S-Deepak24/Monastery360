/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* mindful amber */
        input: "var(--color-input)", /* subtle beige */
        ring: "var(--color-ring)", /* warm monastery gold */
        background: "var(--color-background)", /* warm off-white */
        foreground: "var(--color-foreground)", /* deep brown */
        primary: {
          DEFAULT: "var(--color-primary)", /* warm monastery gold */
          foreground: "var(--color-primary-foreground)", /* deep brown */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* rich earth brown */
          foreground: "var(--color-secondary-foreground)", /* warm off-white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* compassionate red */
          foreground: "var(--color-destructive-foreground)", /* warm off-white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* subtle beige */
          foreground: "var(--color-muted-foreground)", /* medium brown */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* saffron orange */
          foreground: "var(--color-accent-foreground)", /* warm off-white */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* subtle beige */
          foreground: "var(--color-popover-foreground)", /* deep brown */
        },
        card: {
          DEFAULT: "var(--color-card)", /* subtle beige */
          foreground: "var(--color-card-foreground)", /* deep brown */
        },
        success: {
          DEFAULT: "var(--color-success)", /* natural green */
          foreground: "var(--color-success-foreground)", /* warm off-white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* mindful amber */
          foreground: "var(--color-warning-foreground)", /* deep brown */
        },
        error: {
          DEFAULT: "var(--color-error)", /* compassionate red */
          foreground: "var(--color-error-foreground)", /* warm off-white */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        heading: ['Crimson Text', 'serif'],
        body: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        serif: ['Crimson Text', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.8' }],
        'sm': ['0.875rem', { lineHeight: '1.8' }],
        'base': ['1rem', { lineHeight: '1.8' }],
        'lg': ['1.125rem', { lineHeight: '1.8' }],
        'xl': ['1.25rem', { lineHeight: '1.6' }],
        '2xl': ['1.5rem', { lineHeight: '1.4' }],
        '3xl': ['1.875rem', { lineHeight: '1.4' }],
        '4xl': ['2.25rem', { lineHeight: '1.4' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
      },
      spacing: {
        'monastery': 'calc(var(--spacing-base) * 8)', /* 64px base unit */
        'contemplative': 'calc(var(--spacing-base) * 3)', /* 24px */
        'sacred': 'calc(var(--spacing-base) * 2)', /* 16px */
      },
      boxShadow: {
        'monastery': 'var(--shadow-monastery)',
        'elevation': 'var(--shadow-elevation)',
        'gentle': '0 2px 8px rgba(44, 24, 16, 0.06)',
        'warm': '0 4px 16px rgba(255, 153, 51, 0.15)',
      },
      animation: {
        'prayer-wheel': 'rotate 3s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        'gentle-pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'contemplative-fade': 'fadeIn 0.8s ease-in-out',
      },
      keyframes: {
        rotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      gridTemplateColumns: {
        'golden': '1fr 1.618fr',
        'monastery': 'repeat(auto-fit, minmax(320px, 1fr))',
      },
      aspectRatio: {
        'golden': '1.618',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}