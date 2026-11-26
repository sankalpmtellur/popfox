import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { cream: "#fff5e4", ink: "#201c18", orange: "#ff6633", yellow: "#ffd447", green: "#286247", muted: "#f4ead9" } } },
  plugins: [],
} satisfies Config;
