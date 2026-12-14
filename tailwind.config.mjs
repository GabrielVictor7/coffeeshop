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
        coffee: {
          50: "#f8f4f1",
          100: "#efe5dd",
          200: "#dcc7b6",
          300: "#c5a487",
          400: "#ad8262",
          500: "#8f6549",
          600: "#734f3a",
          700: "#5c3f30",
          800: "#4a3429",
          900: "#2f211a",
        },
      },
    },
  },
  plugins: [],
};

export default config;
