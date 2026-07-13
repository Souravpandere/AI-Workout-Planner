/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Core palette pulled from the reference design
        bg: {
          DEFAULT: "#080B14", // page background
          surface: "#0D111C", // navbar / base surface
          card: "#111623", // card background
          elevated: "#151B2B", // hovered / nested card
        },
        border: {
          DEFAULT: "#1E2536",
          subtle: "#171D2C",
        },
        accent: {
          cyan: "#22D3EE",
          blue: "#7C9CFF",
          lilac: "#B8C2FF",
        },
        text: {
          primary: "#F3F5FA",
          secondary: "#9CA6BF",
          muted: "#6B7590",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 24px rgba(34, 211, 238, 0.25)",
        card: "0 1px 0 rgba(255,255,255,0.02) inset, 0 8px 24px rgba(0,0,0,0.35)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(124,156,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(124,156,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "36px 36px",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
