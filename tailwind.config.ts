import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#f7f7f7",
        text: "#0b0b0b",
        muted: "#5b5b5b",
        accent: "#6366F1"
      },
      fontFamily: {
        heading: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui"],
        body: ["Inter", "ui-sans-serif", "system-ui"]
      },
      borderRadius: { xl: "16px", "2xl": "24px" }
    }
  },
  plugins: []
}
export default config
