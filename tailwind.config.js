/** @type {import('next').NextConfig} */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2A43",
          900: "#091B2C",
          800: "#0F2A43",
          700: "#1D4A73",
        },
        accent: {
          DEFAULT: "#D95D39",
          hover: "#BF4C2B",
          light: "#F08C6D",
        },
        gold: {
          DEFAULT: "#D95D39",
          hover: "#BF4C2B",
          light: "#F08C6D",
        },
        sand: {
          DEFAULT: "#FAF9F6",
          alt: "#F2EFE9",
        },
        ink: "#14171A",
        muted: "#5B6470",
        line: "#E3DFD7",
        success: "#2E7D4F",
        error: "#C0392B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-body)", "DM Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        card: "8px",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 8px 24px rgba(15, 42, 67, 0.08)",
        lift: "0 20px 44px rgba(15, 42, 67, 0.14)",
      },
    },
  },
  plugins: [],
};
