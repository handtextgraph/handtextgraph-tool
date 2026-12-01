import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

// Colour scheme (2026-12-02 redesign): black / white / blue only.
// Blue (#2563EB, hover #1D4ED8) is the single accent — links, buttons,
// small accents. Text is near-black (#111827) on white; muted greys for
// secondary text and borders. Legacy token names are kept so existing
// class names keep working, but their values are all scheme colours:
// the old coral brand-blue (#F26B5B) is now a real blue, the old teals
// are now the same blue, and the old navy is near-black.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        platform: {
          navy: "#111827",
          blue: "#2563EB",
          ice: "#F8FAFC",
          white: "#FFFFFF",
          slate: "#64748B",
          border: "#E5E7EB",
        },
        brand: {
          blue: "#2563EB",
          green: "#2563EB",
          ink: "#111827",
          paper: "#FFFFFF",
          cream: "#F8FAFC",
          coral: "#2563EB",
          teal: "#2563EB",
          yellow: "#DBEAFE",
        },
      },
      boxShadow: {
        card: "0 14px 34px rgba(17, 24, 39, 0.08)",
        paper: "0 18px 42px rgba(17, 24, 39, 0.10)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [typography],
};

export default config;
