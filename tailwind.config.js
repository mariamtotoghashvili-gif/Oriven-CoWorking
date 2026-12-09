/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: "#0F2E24",
          rich: "#174234",
          muted: "#2D5A4B",
        },
        gold: {
          DEFAULT: "#C8A24D",
          light: "#DFC480",
          dark: "#9E7B2F",
          soft: "#F7F1E1",
        },
        sage: {
          mist: "#F5F7F5",
          border: "#DCE3DF",
          surface: "#EBF0EC",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 12px 32px -8px rgba(15, 46, 36, 0.08)",
        gold: "0 8px 24px -6px rgba(200, 162, 77, 0.35)",
      },
    },
  },
  plugins: [],
};
