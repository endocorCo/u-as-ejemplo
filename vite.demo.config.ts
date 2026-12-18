// Compila TODO el sitio en un solo archivo HTML (JS, CSS y tipografías dentro).
// Sirve para mandar la demo por WhatsApp o abrirla con doble clic, sin servidor.
// Uso: npm run demo  →  genera ABRIR-DEMO.html en la raíz del proyecto.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { seoPlugin } from "./src/lib/seo-plugin";

export default defineConfig({
  plugins: [react(), tailwindcss(), seoPlugin(), viteSingleFile()],
  build: { outDir: "demo-build", emptyOutDir: true, assetsInlineLimit: 100_000_000 },
});
