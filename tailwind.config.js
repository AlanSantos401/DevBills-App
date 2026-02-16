import tailwindColors from "tailwindcss/colors";
import { colors as customColors } from "./src/styles/colors";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ...tailwindColors, // cores padrão
        ...customColors,   // suas cores custom
      },
    },
  },
  plugins: [],
};
