// Descarga las fotos de Unsplash que usa src/config/business.ts a public/images/
// y cambia la configuración para usar las copias locales. Así el sitio ya no
// depende de Unsplash. Uso: npm run fotos
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const CONFIG = "src/config/business.ts";
const src = readFileSync(CONFIG, "utf8");
const calls = [...src.matchAll(/photo\("([\w-]+)"(?:,\s*(\d+))?\)/g)];
if (calls.length === 0) {
  console.log("No hay fotos de Unsplash pendientes en business.ts. Nada que hacer.");
  process.exit(0);
}
mkdirSync("public/images", { recursive: true });

let updated = src;
let ok = 0;
for (const [call, id, w = "1200"] of calls) {
  const file = `public/images/${id}.jpg`;
  if (!existsSync(file)) {
    const url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78&fm=jpg`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      writeFileSync(file, Buffer.from(await res.arrayBuffer()));
      console.log(`✓ ${id}`);
    } catch (e) {
      console.log(`✗ ${id} no se pudo descargar (${e.message}). Se queda con la URL de Unsplash.`);
      continue;
    }
  }
  updated = updated.split(call).join(`"/images/${id}.jpg"`);
  ok++;
}
writeFileSync(CONFIG, updated);
console.log(`\n${ok} de ${calls.length} fotos guardadas en public/images y business.ts actualizado.`);
