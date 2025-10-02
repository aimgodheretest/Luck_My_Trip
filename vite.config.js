import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  fontFamily: {
    sans: ["Poppins", "sans-serif"], // or your font name
  },
  plugins: [react(), tailwindcss()],
});
