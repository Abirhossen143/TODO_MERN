import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}", // If your files are inside a "src" folder
    "./*.html", // If your HTML file is in the main root folder
  ],
  plugins: [react(), tailwindcss()],
  server: {
    port: 4000,
  },
});
