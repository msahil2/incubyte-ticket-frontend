import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
        },
      },
      backgroundImage: {
        // Event cover gradients (used by <EventCover />)
        "event-1": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "event-2": "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "event-3": "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "event-4": "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "event-5": "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        "event-6": "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
        hero: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
        "brand-gradient": "linear-gradient(to right, #4f46e5, #9333ea)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
