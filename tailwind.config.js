/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [
    function ({ addUtilities }) {
      const newUtilities = {
        ".translate3d-hover-before": {
          transform: "translate3d(0, 0.5em, -1em)",
        },
      };

      addUtilities(newUtilities, ["responsive", "hover"]);
    },
  ],
};
