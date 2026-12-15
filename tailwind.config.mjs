/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/app/**/*.{js,jsx,mdx}",
    "./src/components/**/*.{js,jsx,mdx}",
    "./src/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FCFAF7",
          100: "#F8F5EF",
          200: "#F1EBE1",
          300: "#E7DCCB",
        },
        coffee: {
          50: "#FAF7F5",
          100: "#F2EBE7",
          200: "#E3D3C9",
          300: "#CDB3A2",
          400: "#A88774",
          500: "#7A5A4A",
          600: "#5E4034",
          700: "#4B3026",
          800: "#3A241C",
          900: "#2A1812",
        },
        sand: {
          100: "#F3EBDD",
          200: "#E8D9C4",
          300: "#DCC8AA",
          400: "#C9AF88",
        },
        olive: {
          100: "#EEF1EC",
          200: "#D9E1D3",
          500: "#68745A",
          600: "#56624A",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(42, 24, 18, 0.06)",
        card: "0 2px 10px rgba(42, 24, 18, 0.05)",
      },
      letterSpacing: {
        wideplus: "0.18em",
      },
    },
  },
  plugins: [],
};

export default config;
