/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#f2e8d5",
        parchmentDark: "#e6d5ab",
        sepia: "#7a5c3e",
        ink: "#3b2b20",
        mahogany: "#6b3a2e",
        gold: "#b8860b",
        aged: "#c9b78c",
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body: ["'EB Garamond'", "serif"],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pageTurn: {
          "0%": { opacity: "0", transform: "rotateY(8deg) scale(0.98)" },
          "100%": { opacity: "1", transform: "rotateY(0deg) scale(1)" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 8px 0px rgba(184,134,11,0.4)" },
          "50%": { boxShadow: "0 0 18px 4px rgba(184,134,11,0.7)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out forwards",
        pageTurn: "pageTurn 0.5s ease-out forwards",
        glowPulse: "glowPulse 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
