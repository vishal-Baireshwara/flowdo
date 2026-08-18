/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        card: "var(--card)",
        border: "var(--border)",
        primary: "var(--primary)",
        accent: "var(--accent)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        text: "var(--text)",
        muted: "var(--muted)",
      },
      borderRadius: {
        btn: "16px",
        card: "18px",
        input: "14px",
        sheet: "28px",
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0,0,0,0.06)",
        lift: "0 8px 24px rgba(99,102,241,0.18)",
      },
      spacing: {
        1.5: "6px",
      },
      keyframes: {
        "check-pop": {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.25)" },
          "100%": { transform: "scale(1)" },
        },
        "sheet-up": {
          "0%": { transform: "translateY(24px)", opacity: 0 },
          "100%": { transform: "translateY(0)", opacity: 1 },
        },
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
      animation: {
        "check-pop": "check-pop 220ms ease-out",
        "sheet-up": "sheet-up 220ms cubic-bezier(0.16,1,0.3,1)",
        "fade-in": "fade-in 180ms ease-out",
      },
    },
  },
  plugins: [],
};
