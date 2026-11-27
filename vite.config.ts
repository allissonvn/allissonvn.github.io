import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativo: funciona em allissonvn.github.io e em repositórios de projeto
export default defineConfig({ plugins: [react()], base: "./" });
