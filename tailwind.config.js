/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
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
        gold: {
          DEFAULT: "#C8963E",
          hover: "#B58430",
          light: "#E4C07A",
        },
        sand: {
          DEFAULT: "#FAF7F2",
          alt: "#F1EBE0",
        },
        ink: "#1A1A1A",
        muted: "#5B6470",
        line: "#E3DDD0",
        success: "#2E7D4F",
        error: "#C0392B",
      },
      fontFamily: {
        display: ["var(--font-display)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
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
