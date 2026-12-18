# Nácar Nail Atelier · Plantilla de landing page para estudios de uñas

Landing page premium para estudios de uñas y nail artists, lista para usarse como demo comercial y para personalizarse por cliente editando un solo archivo.

Hecha con React, Vite, TypeScript y Tailwind CSS 4. Misma arquitectura que la plantilla de Espacio Interior.

## Identidad

* Logotipo NÁCAR: Bodoni Moda convertida a trazos, con el acento de la Á dibujado como una uña almendrada color cereza (`src/components/Wordmark.tsx`). Tiene un corte para tamaños chicos (header) y uno de alto contraste (footer gigante).
* Tipografías servidas desde el proyecto: Bodoni Moda (títulos), Geist (texto) y Geist Mono (etiquetas, precios, índices).
* Paleta: leche `#F4EEE8`, porcelana `#FBF8F5`, rosa ballet `#E9C9C2`, cereza `#8E1F2F`, chocolate `#1E1714`.
* Estilo editorial: contenedor de lado a lado, líneas finas en lugar de tarjetas, esquinas rectas, secciones numeradas.

## Empieza aquí

**Solo quiero verla:** abre `ABRIR-DEMO.html` con doble clic. Es todo el sitio en un solo archivo, con las fotos cargando desde Unsplash (necesita internet). También sirve para mandarla por WhatsApp a un cliente.

**Quiero trabajar en el código:**

```bash
npm install
npm run fotos     # descarga las fotos a public/images (una sola vez)
npm run dev       # http://localhost:5173
```

**Comandos:**

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local con recarga automática |
| `npm run fotos` | Descarga las fotos de Unsplash a `public/images` y actualiza `business.ts` para usarlas locales |
| `npm run demo` | Regenera `ABRIR-DEMO.html` (un solo archivo, para mandar o abrir sin servidor) |
| `npm run build` | Compila a `/dist` para subir a Netlify, Vercel o Hostinger |

## Arrancar

```bash
npm install
npm run dev       # servidor local en http://localhost:5173
npm run build     # compila a /dist (Netlify, Vercel, Hostinger, etc.)
npm run preview   # sirve la versión compilada
```

## Personalizar para una nueva clienta

Todo se cambia en **`src/config/business.ts`**. Busca las marcas `✏️ CLIENTE`.

1. **Nombre**: cambia `BRAND` al inicio del archivo (logo tipográfico, footer y SEO).
2. **Contacto**: WhatsApp con lada de país (puede llevar espacios, guiones o paréntesis; se limpian solos), teléfono y correo.
3. **Colores**: `branding.colors`. Se aplican a todo el sitio.
4. **Logo**: pon el archivo en `/public` y escribe la ruta en `branding.logo`. Para el favicon, reemplaza `/public/favicon.svg`.
5. **Servicios y precios**: `services.categories`. Agrega o quita categorías y servicios; `enabled: false` oculta uno sin borrarlo. Precio vacío muestra "Cotizar" y `priceFrom: true` muestra "desde". Los servicios activos aparecen solos en el formulario de citas.
6. **Lookbook (galería)**: `gallery.items`. Fotos reales de trabajos del estudio en `/public/images/` (con permiso de las clientas). Cada foto lleva título, categoría (`tag`, debe coincidir con `gallery.filters`), técnica y forma. El visor a pantalla completa tiene el botón "Quiero este diseño", que manda a WhatsApp el nombre del diseño. La retícula está pensada para 8 fotos; con más se repite el patrón.
6b. **Carta de color**: `shades.items`, los tonos de temporada del estudio. Cada tono abre WhatsApp pidiéndolo.
7. **Fotos principales**: `images` (portada, estudio, detalle y cierre). Si una foto falla, se muestra una muestra de color con textura en lugar de una imagen rota.
8. **El estudio**: historia, nombre de la dueña y tres principios.
8b. **Portada y barra superior**: `hero` (título, pie de foto, cuatro datos clave) y `announcement`.
9. **Higiene**: escribe solo los protocolos que el estudio realmente sigue.
10. **Políticas**: anticipo, tolerancia y cambios reales, o vacía la lista para ocultarlas.
11. **Ubicación y horarios**: `location` y `hours`. Sin dirección, el sitio dice que se comparte al confirmar la cita.
12. **Mensajes de WhatsApp**: cada botón tiene su propio mensaje en `whatsappMessages`.
13. **Secciones**: en `sections` pon `false` para ocultar cualquiera (también sale del menú).
14. **Reseñas**: solo con autorización. Si no hay, `testimonials: false` en `sections`.
15. **Redes**: Instagram, TikTok y Facebook, más `instagramHandle` (aparece en el header y debajo del lookbook).
16. **SEO**: `seo.description`, `seo.siteUrl` y, con dirección real, `enableLocalBusinessSchema: true` para posicionamiento local en Google. Reemplaza `/public/og-image.jpg` (1200 × 630), que es la imagen que sale al compartir el enlace por WhatsApp.
17. **Entrega**: cambia `demoMode` a `false` para quitar las etiquetas de ejemplo.

## Solicitud de citas

El formulario no reserva ni muestra disponibilidad. La clienta elige servicio, día y horario de preferencia, puede marcar que tiene foto de referencia y se abre WhatsApp con el mensaje listo. El estudio confirma después.

Para integrar Calendly, Fresha o Google Calendar:

* Rápido: en `booking` pon `bookingProvider: "external"` y `bookingUrl` con el enlace de reservas. Aparece un botón adicional.
* Completo: crea un proveedor nuevo en `src/lib/booking.ts` que implemente `BookingProvider`.

## Privacidad

El sitio no guarda datos en localStorage, cookies ni servicios de terceros. El formulario solo pide nombre opcional y preferencias.

## Estructura

```
src/
  config/business.ts      ← todo lo editable
  components/             ← una sección por archivo
    Header (con barra superior), Hero, Gallery (lookbook), Services,
    Shades (carta de color), About (estudio e higiene), Process,
    Testimonials, FAQ, Booking, Footer (cierre y logo gigante),
    WhatsAppButton, Wordmark (logotipo), ui (piezas compartidas)
  lib/
    whatsapp.ts           enlaces wa.me
    booking.ts            capa de reservas (extensible)
    theme.ts              colores y navegación
    seo-plugin.ts         inyecta SEO y Open Graph al compilar
public/                   favicon, imagen para compartir, fotos locales
```

## Fotografías de la demo

Vienen de Unsplash (licencia gratuita para uso comercial) y se cargan desde sus servidores. Para cada clienta, reemplázalas por fotos propias en `/public/images/`.
