/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./app/index.html", "./app/src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Vazirmatn",
          "Vazirmatn FD",
          "Segoe UI",
          "Tahoma",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        surface: {
          light: "#f4f7fb",
          "light-2": "#e8eef6",
          dark: "#0d1220",
          "dark-2": "#131a2b",
          "dark-3": "#1b2438",
        },
        ink: {
          light: "#14233a",
          "light-dim": "#51677d",
          dark: "#eaf2ff",
          "dark-dim": "#93a3b8",
        },
        brand: {
          50: "#e6f6ff",
          100: "#bae6fd",
          300: "#7dd3fc",
          500: "#38bdf8",
          600: "#0ea5e9",
          700: "#0369a1",
        },
        accent: {
          500: "#f72585",
          600: "#e0317b",
        },
        star: "#ffc857",
        success: "#34d399",
        warning: "#fbbf24",
        danger: "#f87171",
      },
      spacing: {
        4.5: "1.125rem",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        modalIn: {
          from: { opacity: "0", transform: "translateY(20px) scale(0.95)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.3s infinite linear",
        modalIn: "modalIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};
