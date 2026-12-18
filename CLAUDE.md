# Nácar Nail Atelier · notas para Claude Code

Landing page demo para estudios de uñas. React 19 + Vite + TypeScript + Tailwind CSS 4.

## Comandos
* `npm run dev` servidor local
* `npm run build` compila a /dist (incluye `tsc -b`; debe pasar sin errores)
* `npm run fotos` descarga fotos de Unsplash a public/images y actualiza business.ts
* `npm run demo` genera ABRIR-DEMO.html (sitio completo en un archivo)

## Reglas
* Todo el contenido vive en `src/config/business.ts`. No escribas textos, precios, teléfonos ni colores dentro de los componentes.
* Los colores salen de `branding.colors` como variables `--brand-*`. En las clases usa los tokens: milk, porcelain, blush, cherry, ink, taupe, sand, cocoa.
* Estilo editorial: contenedor `.wrap` de lado a lado, líneas finas (`border-ink/15`), esquinas rectas, etiquetas con la clase `.meta` (Geist Mono en mayúsculas), títulos en Bodoni Moda (`.h-section`). Nada de tarjetas redondeadas ni sombras grandes.
* El logotipo NÁCAR está dibujado en `src/components/Wordmark.tsx`. Para un cliente nuevo se usa `branding.logo`.
* No uses guiones largos en textos visibles.
* Todo botón de contacto usa `waLink()` de `src/lib/whatsapp.ts`. El formulario es una solicitud, nunca una cita confirmada.
* No inventes reseñas, credenciales, ni protocolos de higiene: en la demo van marcados con `<DemoTag>`.
* Revisa a 360 px de ancho: no debe haber scroll horizontal.
