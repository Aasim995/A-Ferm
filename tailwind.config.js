/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050a10",
        surface: "#121212",
        "surface-highlight": "#1a1f26",
        border: "#2a303b",
        accent: {
          cyan: "#00f5ff",
          amber: "#fbbf24",
          danger: "#ef4444",
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': "linear-gradient(to right, #1a1f26 1px, transparent 1px), linear-gradient(to bottom, #1a1f26 1px, transparent 1px)",
      },
      boxShadow: {
        'glow-cyan': '0 0 10px rgba(0, 245, 255, 0.15)',
        'glow-amber': '0 0 10px rgba(251, 191, 36, 0.15)',
      }
    },
  },
  plugins: [],
};


