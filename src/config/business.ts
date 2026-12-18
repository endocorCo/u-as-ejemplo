/* ==========================================================================
   CONFIGURACIÓN CENTRAL DEL SITIO
   ==========================================================================
   Este es el ÚNICO archivo que necesitas editar para cada nueva clienta.
   Textos, servicios, precios, carta de colores, galería, contacto, colores,
   secciones, SEO y mensajes de WhatsApp salen de aquí.

   Busca las marcas  ✏️ CLIENTE  para ubicar rápido lo que cambia.

   Reglas al personalizar:
   • Precios, duraciones, horarios y políticas deben ser los reales del estudio.
   • Los protocolos de higiene solo deben decir lo que el estudio realmente hace.
   • Fotos de la galería: trabajos reales y con permiso de la clienta.
   • Reseñas: solo con autorización.
   • Al entregar, cambia demoMode a false para quitar las etiquetas de ejemplo.
   ========================================================================== */

import type { BusinessConfig } from "../lib/types";

// ✏️ CLIENTE: nombre del estudio (SEO, textos, footer).
// El logotipo dibujado NÁCAR se reemplaza con branding.logo.
const BRAND = "Nácar";

// Fotos de Unsplash de la demo. Si están en /public/images se usan locales.
const photo = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;

export const businessConfig: BusinessConfig = {
  /* MODO DEMO: true muestra etiquetas de "ejemplo". ✏️ CLIENTE: false al entregar. */
  demoMode: true,

  /* IDENTIDAD  ✏️ CLIENTE */
  name: BRAND,
  tagline: "Nail atelier",
  ownerName: "Nombre de la artista",
  ownerRole: "Fundadora y nail artist",

  /* CONTACTO  ✏️ CLIENTE
     whatsapp: con lada de país (México = 52). Espacios, guiones y paréntesis se limpian solos. */
  contact: {
    whatsapp: "525500000000",
    phone: "+52 55 0000 0000",
    email: "hola@ejemplo.com",
  },

  /* MARCA Y COLORES  ✏️ CLIENTE
     logo: ruta a un SVG/PNG en /public. Vacío = logotipo NÁCAR dibujado. */
  branding: {
    colors: {
      primary: "#E9C9C2", // rosa ballet: bloques de color
      secondary: "#1E1714", // chocolate: texto fuerte, botones, fondos oscuros
      accent: "#8E1F2F", // cereza: acento (uña del logo, precios, detalles)
      background: "#F4EEE8", // leche: fondo general
      surface: "#FBF8F5", // porcelana: superficies
      muted: "#8B7D76", // topo: textos secundarios
      sand: "#E9DFD6", // arena: bloques suaves
      ink: "#1E1714", // texto principal
    },
    logo: "",
    favicon: "/favicon.svg",
  },

  /* BARRA SUPERIOR (vacía = se oculta) */
  announcement: ["Agenda de enero abierta", "Citas solo por WhatsApp", "Una clienta a la vez"],

  /* FOTOGRAFÍAS PRINCIPALES  ✏️ CLIENTE
     Si una foto falla, se muestra una muestra de color de la marca. */
  images: {
    hero: { src: photo("1610992015762-45dca7fa3a85", 1600), alt: "Manicura en rosa lechoso sobre tela blanca" },
    studio: { src: photo("1632345031435-8727f6897d53", 1300), alt: "Clienta durante su servicio en el estudio" },
    studioDetail: { src: photo("1619607146034-5a05296c8f9a", 700), alt: "Repisas con esmaltes de colores" },
    finalCta: { src: photo("1736434518489-0eb84070017f", 1100), alt: "Mano con manicura nude sosteniendo una flor" },
  },

  /* SECCIONES VISIBLES (false = oculta la sección y su enlace del menú) */
  sections: {
    shades: true,
    services: true,
    gallery: true,
    about: true,
    hygiene: true,
    process: true,
    testimonials: true,
    faq: true,
    booking: true,
    finalCta: true,
  },

  /* PORTADA
     titleLines + titleItalic forman el título; titleItalic va en cursiva. */
  hero: {
    titleLines: ["Manos", "que se"],
    titleItalic: "notan.",
    subtitle: "Manicura, pedicura y nail art a mano alzada. Un estudio pequeño, con cita y tiempo dedicado solo a ti.",
    primaryCta: "Reservar cita",
    secondaryCta: "Ver galería",
    caption: "Milky pink · Rubber base · Almendra corta",
    facts: [
      { label: "Atención", value: "Solo con cita" },
      { label: "Horario", value: "Martes a sábado" },
      { label: "Especialidad", value: "Nail art a mano" },
      { label: "Reservas", value: "Por WhatsApp" },
    ],
  },

  /* CARTA DE COLOR
     Tonos de la temporada. Al tocar uno, se abre WhatsApp pidiendo ese tono.
     ✏️ CLIENTE: los tonos reales que maneja el estudio. */
  shades: {
    title: "Carta de color",
    season: "Invierno 26",
    intro: "Nuestros tonos de temporada. Toca uno para pedirlo en tu cita.",
    items: [
      { name: "Porcelana", hex: "#F1E6DD", finish: "Cremoso" },
      { name: "Leche de almendra", hex: "#E4CFBF", finish: "Gel" },
      { name: "Ballet", hex: "#E8BFB9", finish: "Gel" },
      { name: "Rubor", hex: "#D1938B", finish: "Cremoso" },
      { name: "Terracota", hex: "#B5634E", finish: "Gel" },
      { name: "Cereza", hex: "#8E1F2F", finish: "Gel" },
      { name: "Ciruela", hex: "#4D2232", finish: "Cremoso" },
      { name: "Chocolate", hex: "#3A251E", finish: "Cromado" },
    ],
  },

  /* SERVICIOS Y PRECIOS
     enabled: false oculta el servicio. price vacío = "Cotizar". priceFrom = "desde".
     ✏️ CLIENTE: precios y duraciones REALES. Los de la demo son de ejemplo. */
  services: {
    title: "Menú de servicios",
    intro: "Todos los servicios incluyen limpieza, preparación de cutícula y acabado.",
    note: "El precio final puede variar según largo, forma y diseño.",
    categories: [
      {
        name: "Manos",
        services: [
          {
            enabled: true,
            name: "Manicura spa",
            description: "Cutícula, exfoliación, hidratación y esmalte tradicional.",
            duration: "45 min",
            price: "$250",
          },
          {
            enabled: true,
            name: "Gelish",
            description: "Esmalte en gel de larga duración sobre uña natural.",
            duration: "1 h",
            price: "$300",
          },
          {
            enabled: true,
            name: "Rubber base",
            description: "Nivela y fortalece la uña natural para dejarla crecer.",
            duration: "1 h 15 min",
            price: "$380",
          },
          {
            enabled: true,
            name: "Acrílico",
            description: "Extensión esculpida en la forma y el largo que elijas.",
            duration: "2 h",
            price: "$550",
            priceFrom: true,
          },
          {
            enabled: true,
            name: "Polygel",
            description: "Extensión ligera, flexible y de acabado natural.",
            duration: "1 h 45 min",
            price: "$500",
            priceFrom: true,
          },
        ],
      },
      {
        name: "Pies",
        services: [
          {
            enabled: true,
            name: "Pedicure spa",
            description: "Remojo, exfoliación, cutícula, limado e hidratación con masaje.",
            duration: "1 h",
            price: "$350",
          },
          {
            enabled: true,
            name: "Pedicure con gelish",
            description: "Pedicure completo con esmalte en gel.",
            duration: "1 h 15 min",
            price: "$420",
          },
        ],
      },
      {
        name: "Arte y extras",
        services: [
          {
            enabled: true,
            name: "Nail art a mano alzada",
            description: "Diseño pintado a mano, por uña o set completo.",
            duration: "",
            price: "$30",
            priceFrom: true,
          },
          {
            enabled: true,
            name: "French y baby boomer",
            description: "Acabados clásicos y degradados.",
            duration: "",
            price: "$80",
          },
          {
            enabled: true,
            name: "Cromado",
            description: "Efecto espejo o perla sobre cualquier color.",
            duration: "",
            price: "$60",
          },
          {
            enabled: true,
            name: "Retiro de producto",
            description: "Retiro cuidadoso de gel o acrílico.",
            duration: "30 min",
            price: "$120",
          },
        ],
      },
    ],
  },

  /* GALERÍA (LOOKBOOK)
     filters: categorías para filtrar. Cada foto lleva un tag que coincide con un filtro.
     ✏️ CLIENTE: fotos de trabajos reales del estudio. */
  gallery: {
    title: "Lookbook",
    intro: "Trabajos hechos en el estudio. Si te gusta uno, ábrelo y agenda uno igual o parecido.",
    filters: ["Nude y rosa", "Nail art", "Oscuros", "Brillos"],
    items: [
      {
        src: photo("1604654894610-df63bc536371", 900),
        alt: "Uñas con diseño carey y anillo dorado",
        title: "Carey",
        tag: "Nail art",
        technique: "Gelish y nail art",
        shape: "Almendra",
        shade: "#5A3A2A",
      },
      {
        src: photo("1630843599725-32ead7671867", 900),
        alt: "Manicura blanca lechosa",
        title: "Milky white",
        tag: "Nude y rosa",
        technique: "Rubber base",
        shape: "Cuadrada suave",
        shade: "#EFE7E0",
      },
      {
        src: photo("1607779097040-26e80aa78e66", 900),
        alt: "Uñas malva con brillo plateado",
        title: "Malva glitter",
        tag: "Brillos",
        technique: "Gelish",
        shape: "Almendra",
        shade: "#B9969C",
      },
      {
        src: photo("1612887390768-fb02affea7a6", 900),
        alt: "Manicura rosa sobre tela blanca",
        title: "Ballet",
        tag: "Nude y rosa",
        technique: "Gelish",
        shape: "Ovalada",
        shade: "#E8BFB9",
      },
      {
        src: photo("1604654894611-6973b376cbde", 900),
        alt: "Manicura negra con anillo plateado",
        title: "Negro laca",
        tag: "Oscuros",
        technique: "Gelish",
        shape: "Corta",
        shade: "#1E1714",
      },
      {
        src: photo("1770210257340-dc2b0f44642a", 900),
        alt: "Uñas almendradas doradas",
        title: "Oro líquido",
        tag: "Brillos",
        technique: "Polygel y cromado",
        shape: "Almendra larga",
        shade: "#B99A62",
      },
      {
        src: photo("1519014816548-bf5fe059798b", 900),
        alt: "Manicura rosa en primer plano",
        title: "Rubor",
        tag: "Nude y rosa",
        technique: "Gelish",
        shape: "Ovalada",
        shade: "#D1938B",
      },
      {
        src: photo("1736434518489-0eb84070017f", 900),
        alt: "Manicura nude sosteniendo una flor",
        title: "Nude natural",
        tag: "Nude y rosa",
        technique: "Rubber base",
        shape: "Almendra corta",
        shade: "#E4CFBF",
      },
    ],
  },

  /* EL ESTUDIO  ✏️ CLIENTE */
  about: {
    title: "Un estudio pequeño, a propósito.",
    paragraphs: [
      "Aquí va la historia del estudio en dos o tres líneas: quién lo fundó, desde cuándo y qué lo hace distinto.",
      "Un segundo párrafo sobre la forma de trabajar: sin prisas, una clienta a la vez y diseños pensados para cada mano.",
    ],
    principles: [
      { title: "Sin prisas", text: "Cada cita tiene su tiempo. No empalmamos clientas." },
      { title: "A mano alzada", text: "Los diseños se pintan a mano, no con calcomanías." },
      { title: "Asesoría honesta", text: "Te decimos qué forma y largo le van a tu uña." },
    ],
  },

  /* HIGIENE  ✏️ CLIENTE: solo lo que el estudio realmente hace. */
  hygiene: {
    title: "Higiene sin letras chiquitas.",
    items: [
      { title: "Instrumental esterilizado", text: "El metal se limpia y esteriliza después de cada clienta." },
      { title: "Desechables por clienta", text: "Limas, pulidores y toallas se usan una sola vez." },
      { title: "Marcas profesionales", text: "Te decimos qué productos usamos en tus uñas." },
    ],
  },

  /* CÓMO RESERVAR Y POLÍTICAS  ✏️ CLIENTE (policies vacía = se oculta) */
  process: {
    title: "Reservar toma un minuto.",
    steps: [
      { title: "Elige", text: "Tu servicio y, si quieres, una foto de referencia." },
      { title: "Escribe", text: "Manda tu solicitud por WhatsApp con día y horario." },
      { title: "Confirma", text: "Te respondemos con la disponibilidad real." },
    ],
    policies: [
      { label: "Anticipo", text: "Se solicita un anticipo para apartar, que se descuenta del total." },
      { label: "Tolerancia", text: "15 minutos. Después, el servicio puede ajustarse o reagendarse." },
      { label: "Cambios", text: "Reagenda avisando con al menos 24 horas de anticipación." },
    ],
  },

  /* UBICACIÓN Y HORARIOS  ✏️ CLIENTE
     Si address queda vacío: "La dirección se comparte al confirmar". */
  location: { address: "", neighborhood: "", city: "", state: "", mapUrl: "", reference: "" },
  hours: [
    { days: "Martes a viernes", time: "10:00 a 20:00" },
    { days: "Sábado", time: "9:00 a 17:00" },
    { days: "Domingo y lunes", time: "Cerrado" },
  ],

  /* SOLICITUD DE CITA
     Preferencias, NO disponibilidad en tiempo real.
     bookingProvider "external" + bookingUrl agrega un botón a Calendly, Fresha, etc. */
  booking: {
    preferredDays: ["Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    preferredTimes: ["Mañana", "Mediodía", "Tarde"],
    bookingProvider: "whatsapp",
    bookingUrl: "",
  },

  /* MENSAJES DE WHATSAPP
     {servicio}, {tono}, {dia}, {horario}, {nombre}, {referencia} se reemplazan solos. */
  whatsappMessages: {
    general: "Hola, me gustaría información sobre sus servicios y disponibilidad.",
    booking: "Hola, me gustaría reservar una cita. ¿Qué disponibilidad tienen?",
    service: "Hola, me interesa el servicio de {servicio}. ¿Qué disponibilidad tienen?",
    design: 'Hola, vi el diseño "{servicio}" en su lookbook y me gustaría uno así. ¿Me pueden cotizar?',
    shade: "Hola, me gustaría el tono {tono} de su carta de color. ¿Qué disponibilidad tienen?",
    location: "Hola, ¿me pueden compartir la ubicación del estudio?",
    request:
      "Hola{nombre}, me gustaría solicitar una cita.\n\nServicio: {servicio}\nDía de preferencia: {dia}\nHorario de preferencia: {horario}{referencia}\n\nQuedo atenta a la disponibilidad para confirmar.",
  },

  /* RESEÑAS (solo con autorización). En la demo son ilustrativas. */
  testimonials: [
    {
      text: "Aquí va una reseña real de una clienta, por ejemplo sobre el trato o cuánto le duró el gelish.",
      context: "Gelish",
    },
    {
      text: "Un segundo ejemplo. Puedes copiar las mejores reseñas de Google o Instagram con permiso de quien las escribió.",
      context: "Acrílico",
    },
    { text: "Así se vería una tercera reseña dentro del diseño.", context: "Pedicure spa" },
  ],

  /* PREGUNTAS FRECUENTES  ✏️ CLIENTE */
  faq: [
    {
      q: "¿Cómo reservo?",
      a: "Por WhatsApp, desde cualquier botón de esta página o con el formulario de reserva. Te respondemos con la disponibilidad para confirmar.",
    },
    {
      q: "¿Puedo llevar una foto de referencia?",
      a: "Sí. Mándala al reservar para revisar si el diseño se puede hacer y darte un precio aproximado.",
    },
    {
      q: "¿Cuánto dura el gelish?",
      a: "Depende del cuidado y del crecimiento de cada uña. En tu cita te damos recomendaciones para que dure más.",
    },
    {
      q: "¿Retiran producto de otro lugar?",
      a: "Sí, con costo adicional. Avísanos al reservar para considerar el tiempo.",
    },
    { q: "¿Qué formas de pago aceptan?", a: "Las formas de pago se confirman al reservar tu cita." },
    {
      q: "¿Qué pasa si llego tarde o necesito cancelar?",
      a: "Revisa las políticas de reserva en esta página. Si surge algo, escríbenos lo antes posible.",
    },
  ],

  /* REDES (URL completa; vacío = no se muestra)  ✏️ CLIENTE */
  socialMedia: { instagram: "", tiktok: "", facebook: "", instagramHandle: "@nacar.nails" },

  /* AVISO DE PRIVACIDAD  ✏️ CLIENTE: conforme a la legislación vigente. */
  privacy: {
    url: "",
    text: [
      "Texto de ejemplo para la demostración del sitio. El aviso de privacidad definitivo debe redactarlo el responsable del estudio conforme a la legislación aplicable.",
      "Este sitio no guarda datos personales. Los mensajes enviados por WhatsApp se rigen por las condiciones de ese servicio y los atiende directamente el estudio.",
    ],
  },

  /* SEO  ✏️ CLIENTE (enableLocalBusinessSchema solo con dirección real) */
  seo: {
    title: `${BRAND} Nail Atelier · Manicura, pedicura y nail art con cita`,
    description:
      "Estudio de uñas con atención personalizada: gelish, rubber base, acrílico, polygel, pedicure spa y nail art a mano alzada. Reserva por WhatsApp.",
    siteUrl: "",
    ogImage: "/og-image.jpg",
    locale: "es_MX",
    keywords: "uñas, manicura, pedicura, gelish, rubber base, acrílico, nail art, estudio de uñas",
    enableLocalBusinessSchema: false,
  },
};
