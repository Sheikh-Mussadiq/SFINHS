/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--primary)",
          light: "var(--primary-light)",
          dark: "var(--primary-dark)",
        },
        secondary: { DEFAULT: "var(--secondary)" },
        accent: { DEFAULT: "var(--accent)" },
        "accent-warm": { DEFAULT: "var(--accent-warm)" },
        background: "var(--background)",
        surface: { DEFAULT: "var(--surface)", deep: "var(--surface-deep)" },
        text: "var(--text)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        rule: "var(--rule)",
      },
      fontFamily: {
        heading: ["Fraunces", "ui-serif", "Georgia", "serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(42, 31, 21, 0.12)",
        card: "0 10px 40px -12px rgba(42, 31, 21, 0.18)",
        glow: "0 20px 60px -20px rgba(201, 169, 97, 0.4)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
        "warm-gradient": "linear-gradient(135deg, var(--accent) 0%, var(--accent-warm) 100%)",
      },
    },
  },
  plugins: [],
};
