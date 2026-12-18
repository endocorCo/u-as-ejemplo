// Después de compilar con vite.demo.config.ts, copia el HTML a la raíz como
// ABRIR-DEMO.html y mete el favicon dentro del archivo.
import { readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";

const html = readFileSync("demo-build/index.html", "utf8");
const favicon = existsSync("public/favicon.svg")
  ? "data:image/svg+xml," + encodeURIComponent(readFileSync("public/favicon.svg", "utf8"))
  : "";
const out = favicon ? html.replace(/href="\/favicon\.svg"/, `href="${favicon}"`) : html;
writeFileSync("ABRIR-DEMO.html", out);
rmSync("demo-build", { recursive: true, force: true });
console.log(`ABRIR-DEMO.html listo (${(out.length / 1024).toFixed(0)} KB). Ábrelo con doble clic.`);
