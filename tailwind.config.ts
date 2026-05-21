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
        paper: "#f6e7c8",
        ink: "#111111",
        crayon: {
          yellow: "#ffd44f",
          red: "#ef4444",
          blue: "#3b82f6",
          green: "#45b35c",
          pink: "#f472b6",
          purple: "#9b5de5",
        },
      },
      boxShadow: {
        sketch: "6px 6px 0 #000",
        "sketch-sm": "4px 4px 0 #000",
      },
      fontFamily: {
        marker: ['"Permanent Marker"', "cursive"],
        hand: ['"Permanent Marker"', "cursive"],
      },
    },
  },
  plugins: [],
};

export default config;
