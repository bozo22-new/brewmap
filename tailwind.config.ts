import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: "#1b1815", espresso: "#2d261f", caramel: "#c99d6c", cream: "#f1eae0", paper: "#f0e9df" }, fontFamily: { sans: ["Funnel Sans", "Arial", "sans-serif"], display: ["Funnel Display", "Arial", "sans-serif"] } } },
  plugins: []
};
export default config;
