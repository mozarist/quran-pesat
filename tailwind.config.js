/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#FCF6EA",
        foreground: "#525252",
        muted: "#7c7c7c",
        card: "#EDEBDF",
        border: "#D4D4D4",
        primary: "#8E977D",
        'primary-foreground': "#ffffff",
        'primary-muted': "#8E977D50",
        secondary: "#8A7650",
        success: "#00B517",
        warning: "#FE9A00",
        danger: "#FF3B30",
        info: "#1447E6",
        accent: "#DBCEA5",
        'accent-green': "#00B517",
        'accent-orange': "#FE9A00",
        'accent-red': "#800800",
        'accent-blue': "#50A2FF",
      },
    },
  },
  plugins: [],
};
