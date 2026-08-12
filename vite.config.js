import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// IMPORTANTE: si publicas en https://<usuario>.github.io/<nombre-repo>/,
// cambia "base" a "/<nombre-repo>/". Si usas un dominio propio o
// <usuario>.github.io (repo raíz), deja base en "/".
export default defineConfig({
  plugins: [react()],
  base: "/reto/",
});
