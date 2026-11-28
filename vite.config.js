import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// VITE_BASE is "/" locally. The GitHub Pages workflow sets it to "/<repo-name>/".
export default defineConfig({ base: process.env.VITE_BASE || "/", plugins: [react(), tailwindcss()] });