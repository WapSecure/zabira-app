import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1A1A",
        secondary: "#299BFF",
        accent: "#16A249",
        accent2: "#0044EE",
        warning: "#E7B008",
        error: "#DC2828",
        neutral: {
          50: "#FCFCFC",
          100: "#F4F4F5",
          200: "#E1E1E2",
          300: "#819099",
        },
        blue: {
          50: "#D6ECFF",
          100: "#A3D4FF",
          200: "#D6E2FF",
        },
      },
      fontSize: {
        "2xs": "0.625rem",
      },
      spacing: {
        "18": "4.5rem",
        "145": "36.25rem",
        "28": "7rem",
      },
      maxWidth: {
        "145": "36.25rem",
      },
      maxHeight: {
        "28": "7rem",
      },
    },
  },
  plugins: [],
};
export default config;
