import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nuit: { DEFAULT: "#17152D", 900: "#0F0E1F", 800: "#17152D", 700: "#221F40", 600: "#2E2A55" },
        violet: { DEFAULT: "#6950B5", light: "#8C77D1", dark: "#4E3A8E" },
        or: { DEFAULT: "#E2BC7B", light: "#F0D7A6", dark: "#B98F4E" },
        creme: { DEFAULT: "#F5E7CF", dark: "#E8D4B0" },
        turquoise: { DEFAULT: "#4A9B98", light: "#6FBDBA", dark: "#33716F" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        twinkle: { "0%,100%": { opacity: "0.3" }, "50%": { opacity: "1" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        pagein: { from: { opacity: "0", transform: "translateX(24px) rotateY(-8deg)" }, to: { opacity: "1", transform: "none" } },
        pageinback: { from: { opacity: "0", transform: "translateX(-24px) rotateY(8deg)" }, to: { opacity: "1", transform: "none" } },
        fadeup: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        twinkle: "twinkle 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        pagein: "pagein .55s cubic-bezier(.2,.7,.2,1) both",
        pageinback: "pageinback .55s cubic-bezier(.2,.7,.2,1) both",
        fadeup: "fadeup .6s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
