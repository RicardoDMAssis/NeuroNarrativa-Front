// tailwind.config.ts
const config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: "#7B61FF",   // Roxo
        secondary: "#4CAF50", // Verde
        "bg-light": "#F8F9FA",
      },
    },
  },
  plugins: [],
};
export default config;