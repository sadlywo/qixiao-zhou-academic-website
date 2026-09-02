import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: "#eff8fb",
          100: "#d8eef5",
          200: "#b7dce9",
          500: "#247f9f",
          600: "#166783",
          700: "#14546a"
        },
        ink: "#17202a",
        muted: "#667085",
        line: "#d9e2ec"
      },
      boxShadow: {
        soft: "0 12px 32px rgba(23, 32, 42, 0.06)"
      }
    }
  },
  plugins: []
};

export default config;
