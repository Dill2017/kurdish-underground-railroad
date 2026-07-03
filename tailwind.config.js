/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0a0e14",
          800: "#0f141c",
          700: "#161d28",
          600: "#1e2733",
          500: "#2a3440",
        },
        slateblue: {
          400: "#4a5a72",
          300: "#6b7d96",
        },
        amber: {
          route: "#f5b942",
          glow: "#ffcf6b",
        },
      },
      fontFamily: {
        serif: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 60px -15px rgba(0, 0, 0, 0.7)",
        glow: "0 0 24px 4px rgba(245, 185, 66, 0.45)",
      },
      keyframes: {
        pulsering: {
          "0%": { transform: "scale(0.6)", opacity: "0.9" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        pulsering: "pulsering 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
