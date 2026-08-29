import tailwindcss from "@tailwindcss/vite"; // 추가
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 추가
  ],
});
