import type { BlogPostData } from "@/lib/blog-seo";
import { SITE_URL, blogPostPath, getBlogPost } from "@/lib/seo/routes";

// Shared data for the EN/ES pair:
// /blog/dont-look-for-the-best-coworking-in-medellin  <->  /es/blog/no-busques-el-mejor-coworking-de-medellin
// Body copy is verbatim from the approved post. Only the visual layout is ours.

export type BestCoworkingLang = "en" | "es";

const POST_ID = "dont-look-for-the-best-coworking-in-medellin";

export const BEST_COWORKING_SLUGS: Record<BestCoworkingLang, string> = getBlogPost(POST_ID).slugs;

export const BEST_COWORKING_BASE_URL = SITE_URL;

// next-intl uses localePrefix "as-needed": English is served without /en.
export function bestCoworkingLocalePrefix(lang: BestCoworkingLang) {
  return lang === "en" ? "" : "/es";
}

export function bestCoworkingPath(lang: BestCoworkingLang) {
  return `${bestCoworkingLocalePrefix(lang)}/blog/${BEST_COWORKING_SLUGS[lang]}`;
}

export function bestCoworkingUrl(lang: BestCoworkingLang) {
  return `${BEST_COWORKING_BASE_URL}${bestCoworkingPath(lang)}`;
}

// Meta titles are the approved short ones, used whole verbatim.
export const BEST_COWORKING_META_TITLE: Record<BestCoworkingLang, string> = {
  en: "Don't Look for the Best Coworking in Medellín",
  es: "No busques el mejor coworking de Medellín",
};

const BEST_COWORKING_TITLE: Record<BestCoworkingLang, string> = {
  en: "Don't Look for the Best Coworking in Medellín",
  es: "No busques el mejor coworking de Medellín",
};

const BEST_COWORKING_H1: Record<BestCoworkingLang, string> = {
  en: "Don't look for the best coworking in Medellín. Look for the one that fits what you need today",
  es: "No busques el mejor coworking de Medellín. Busca el que encaja con lo que necesitas hoy",
};

export interface BestCoworkingImage {
  src: string;
  width: number;
  height: number;
}

// No cover yet. When it lands, drop the two files in
// /assets/images/blog/best-coworking-medellin/ (hero .webp ~1168x784, og .jpg 1200x630),
// fill both objects below and the alt text in copy.alt.hero (both languages).
// While null: the article skips the hero figure and metadata/JSON-LD fall back to DEFAULT_BLOG_IMAGE.
export const BEST_COWORKING_IMAGES: { hero: BestCoworkingImage | null; og: BestCoworkingImage | null } = {
  hero: null,
  og: null,
};

const shared = {
  title: BEST_COWORKING_TITLE,
  description: {
    en: "“Best coworking 2026” lists tell you Wi-Fi and price. They don't tell you if the space has the energy, noise, and people your session today actually needs. How to choose with real context in Medellín.",
    es: "Las listas de “mejores coworkings 2026” te dicen Wi-Fi y precio. No te dicen si el espacio tiene la energía, el ruido y la gente que tu sesión de hoy requiere. Cómo elegir con contexto real en Medellín.",
  },
  keywords: {
    en: [
      "best coworking Medellín",
      "coworking spaces Medellín 2026",
      "how to choose a coworking",
      "coworking Laureles",
      "coworking El Poblado",
      "remote work Medellín",
      "digital nomads Medellín",
      "real-time workspace context",
      "Coffi",
    ],
    es: [
      "mejor coworking Medellín",
      "coworkings en Medellín 2026",
      "cómo elegir coworking",
      "coworking Laureles",
      "coworking El Poblado",
      "trabajo remoto Medellín",
      "nómadas digitales Medellín",
      "contexto en tiempo real espacios de trabajo",
      "Coffi",
    ],
  },
  publishDate: getBlogPost(POST_ID).publishDate,
  lastModified: getBlogPost(POST_ID).lastModified,
  category: "City Guide",
  author: { name: "Coffi Team", url: "https://coffi.com.co/about-us" },
  // Only set once the og cover exists; otherwise blog-seo uses DEFAULT_BLOG_IMAGE.
  ...(BEST_COWORKING_IMAGES.og ? { image: `${BEST_COWORKING_BASE_URL}${BEST_COWORKING_IMAGES.og.src}` } : {}),
};

export function bestCoworkingBlogData(lang: BestCoworkingLang): BlogPostData {
  return {
    ...shared,
    slug: BEST_COWORKING_SLUGS[lang],
    // ~940 words at 200 wpm (~5 min). Same value as the registry card.
    readingTime: lang === "es" ? "5 min de lectura" : "5 min read",
  };
}

// Rich text segment: plain string, or a styled/linked fragment.
export type Seg = string | { t: string; href?: string; em?: boolean; strong?: boolean };
export type Rich = Seg[];

// A paragraph or list item with a bold lead-in followed by the rest of the sentence.
export interface LeadItem {
  lead: string;
  body: Rich;
}

export interface BestCoworkingCopy {
  h1: string;
  // First paragraph of the body, shown as the hero lead (not repeated below).
  lead: string;
  dateLabel: string;
  readingTimeLabel: string;
  // Filled when the cover lands (see BEST_COWORKING_IMAGES).
  alt: { hero?: string };
  intro: { p1: Rich; p2: string };
  lists: { h2: string; p1: string; items: string[]; p2: Rich; p3: string; p4: string };
  context: { h2: string; p1: Rich; areas: LeadItem[]; p2: string; moments: string[]; p3: string };
  choose: { h2: string; p1: string; p2: string; items: LeadItem[]; p3: string };
  fits: { h2: string; p1: string; p2: string; p3: Rich };
  signoff: string;
  cta: Rich;
  related: { label: string; ids: string[] };
}

export const COFFI_APP_URL = "https://app.coffi.com.co";

const SPACE_ES = blogPostPath(getBlogPost("the-space-you-choose-today"), "es");
const SPACE_EN = blogPostPath(getBlogPost("the-space-you-choose-today"), "en");
const RHYTHM_ES = blogPostPath(getBlogPost("medellin-2026-where-your-rhythm-finds-its-place"), "es");
const RHYTHM_EN = blogPostPath(getBlogPost("medellin-2026-where-your-rhythm-finds-its-place"), "en");
const RIGHT_PLACE_ES = blogPostPath(getBlogPost("the-right-place-today-isnt-the-usual-one"), "es");
const RIGHT_PLACE_EN = blogPostPath(getBlogPost("the-right-place-today-isnt-the-usual-one"), "en");

export const BEST_COWORKING_RELATED_IDS = [
  "the-right-place-today-isnt-the-usual-one",
  "medellin-2026-the-hub-where-rhythm-actually-matters",
  "best-cafes-and-workfriendly-spaces-in-medellin",
];

export const BEST_COWORKING_COPY: Record<BestCoworkingLang, BestCoworkingCopy> = {
  es: {
    h1: BEST_COWORKING_H1.es,
    lead: "Abres una guía de “best coworking spaces Medellín 2026”. Ves precios, velocidades de Wi-Fi, fotos bonitas y un ranking. Eliges el número 1. Llegas. Está lleno, hay una llamada en altavoz a dos mesas, la luz de la tarde entra fuerte y la energía se siente más social que de foco. Dos horas después estás buscando otro lugar.",
    dateLabel: "2 de noviembre de 2026",
    readingTimeLabel: "5 min",
    alt: {},
    intro: {
      p1: [
        "El ranking no falló. Simplemente midió lo que puede medir un listado estático: dirección, amenidades, reseñas promedio. No midió lo que importa ",
        { t: "hoy", em: true },
        ": el ruido real, la densidad, la calidad del aire, si hay gente en modo deep work o en modo networking, o cómo se siente el espacio a esta hora.",
      ],
      p2: "En Medellín esto pasa todo el tiempo. La ciudad tiene densidad real de espacios —Semilla y Circular en Laureles, Atom House, NOI o Tinkko en zonas de Poblado y alrededores, WeWork para quien necesita algo más corporativo— y cada uno tiene su perfil. Pero ese perfil no es fijo.",
    },
    lists: {
      h2: "Por qué las listas de “el mejor” se quedan cortas",
      p1: "Una lista puede decirte que un espacio tiene 200 Mbps y cabinas de llamadas. Eso es útil. Lo que no te dice es:",
      items: [
        "Si hoy a las 2 p.m. hay un grupo grande hablando y el nivel de ruido supera los 60 dBA (el umbral donde la concentración empieza a caer).",
        "Si el aire se siente pesado o fresco.",
        "Si la luz natural está ayudando o cegando.",
        "Si la gente que está ahí está en modo foco o en modo social.",
        "Cómo se siente el lugar después de la lluvia de la tarde o un viernes.",
      ],
      p2: [
        { t: "La investigación en calidad ambiental interior es consistente", href: SPACE_ES },
        ": temperatura, ventilación, ruido, luz y elementos naturales influyen directamente en atención, fatiga y capacidad de restaurarte. No es decoración. Es parte de cómo trabaja tu cerebro.",
      ],
      p3: "Los coworkings tampoco crean comunidad por el simple hecho de existir. Estudios recientes muestran que poner gente en el mismo lugar no genera conexiones automáticas. La gente puede estar “trabajando juntos pero solos”. Lo que importa son las condiciones: el diseño, la facilitación y, sobre todo, si el espacio tiene la energía que buscas en ese momento.",
      p4: "El resultado es el ciclo conocido: sigues la lista, eliges por precio o por reseñas, y terminas adaptándote al lugar en lugar de que el lugar se adapte a ti.",
    },
    context: {
      h2: "El contexto cambia más rápido que el ranking",
      p1: [{ t: "En Medellín la diferencia entre barrios ya es un primer filtro útil", href: RHYTHM_ES }, "."],
      areas: [
        {
          lead: "Laureles",
          body: [
            "tiende a sentirse más local, caminable y con mejor relación precio-valor para estancias más largas. Espacios como Semilla (abierto fines de semana, mezcla de café y cowork) o Circular (La Casa Redonda, con pulso de emprendedores locales) suelen atraer un mix de gente que vive o se queda más tiempo.",
          ],
        },
        {
          lead: "El Poblado y alrededores",
          body: [
            "concentran más densidad de nómadas, opciones y energía social. Atom House destaca por Wi-Fi rápido y ambiente amigable; NOI por infraestructura sólida y horarios extendidos; Tinkko por flexibilidad de pases. Es más fácil “caer” en un espacio y encontrar gente, pero también más fácil que el ruido y el flujo social cambien el carácter del lugar de un día a otro.",
          ],
        },
      ],
      p2: "Eso ya es contexto. Pero incluso dentro del mismo barrio y el mismo espacio, el día importa:",
      moments: [
        "Mañana temprano: más silencio, luz suave, gente en foco.",
        "Después del almuerzo: más movimiento, llamadas, saturación posible.",
        "Tarde lluviosa: cambia la dinámica de muchos cafés y espacios con terraza.",
        "Viernes: más energía social en casi todos lados.",
      ],
      p3: "Tu intención también cambia. Un día necesitas deep work. Otro, no quieres estar solo. Otro, tienes llamadas y necesitas cabinas libres. El “mejor” del ranking rara vez es el mejor para los tres.",
    },
    choose: {
      h2: "Cómo elegir según lo que necesitas hoy (no según la lista)",
      p1: "No se trata de abandonar los rankings. Se trata de usarlos como punto de partida y luego leer el contexto real.",
      p2: "Algunas señales prácticas:",
      items: [
        {
          lead: "Foco profundo:",
          body: [
            "Prioriza espacios con zonas más tranquilas, buena luz natural sin glare, y reportes recientes de bajo ruido. En Laureles, Semilla o Circular suelen funcionar bien en las mañanas. En Poblado, Atom House o NOI en horas tempranas.",
          ],
        },
        {
          lead: "Necesitas energía social o no quieres aislamiento:",
          body: [
            "Busca lugares con más movimiento y gente trabajando (no solo de paso). El Poblado concentra más eso de forma natural.",
          ],
        },
        {
          lead: "Llamadas o reuniones:",
          body: ["Verifica disponibilidad real de cabinas en ese momento, no solo que “existen”."],
        },
        {
          lead: "Estás bajo de energía:",
          body: [
            "Espacios con plantas, luz suave y menos densidad suelen restaurar más. A veces un cambio de barrio (Laureles si venías de Poblado, o viceversa) basta.",
          ],
        },
      ],
      p3: "La diferencia clave es la información que llega en tiempo real: fotos recientes, reportes de ocupación y ruido, o simplemente saber qué está pasando ahora. Eso convierte un listado estático en algo vivo.",
    },
    fits: {
      h2: "De “el mejor coworking” a “el que encaja hoy”",
      p1: "Medellín ya tiene la oferta. Lo que falta en la mayoría de las guías es la capa de contexto: qué espacio está alineado con tu energía y tu intención en este momento.",
      p2: "Cuando esa información existe, dejas de pelear con el ambiente. Eliges con claridad. El día deja de sentirse a medias.",
      p3: [
        { t: "El lugar correcto no es el que ganó el ranking de 2026", href: RIGHT_PLACE_ES },
        ". Es el que te permite prosperar ",
        { t: "hoy", em: true },
        ".",
      ],
    },
    signoff: "Be where you thrive.",
    cta: [
      "Coffi te muestra el contexto real de los espacios cerca de ti —ruido, energía, quién está trabajando— para que elijas según tu día, no según una lista. ",
      { t: "Explora el mapa", href: COFFI_APP_URL },
      ".",
    ],
    related: { label: "Blog Coffi", ids: BEST_COWORKING_RELATED_IDS },
  },
  en: {
    h1: BEST_COWORKING_H1.en,
    lead: "You open a “best coworking spaces Medellín 2026” guide. You see prices, Wi-Fi speeds, nice photos, and a ranking. You pick number 1. You arrive. It’s full, someone is on a speaker call two tables away, the afternoon light is harsh, and the energy feels more social than focused. Two hours later you’re looking for another place.",
    dateLabel: "November 2, 2026",
    readingTimeLabel: "5 min",
    alt: {},
    intro: {
      p1: [
        "The ranking didn’t fail. It simply measured what a static list can measure: address, amenities, average reviews. It didn’t measure what matters ",
        { t: "today", em: true },
        ": the real noise, the density, the air quality, whether people are in deep-work mode or networking mode, or how the space feels at this hour.",
      ],
      p2: "In Medellín this happens all the time. The city has real density of spaces —Semilla and Circular in Laureles, Atom House, NOI or Tinkko in Poblado and surrounding areas, WeWork for anyone who needs something more corporate— and each has its profile. But that profile isn’t fixed.",
    },
    lists: {
      h2: "Why “the best” lists fall short",
      p1: "A list can tell you a space has 200 Mbps and call booths. That’s useful. What it doesn’t tell you is:",
      items: [
        "Whether today at 2 p.m. a large group is talking and the noise level exceeds 60 dBA (the threshold where concentration starts to drop).",
        "Whether the air feels heavy or fresh.",
        "Whether the natural light is helping or blinding.",
        "Whether the people there are in focus mode or social mode.",
        "How the place feels after the afternoon rain or on a Friday.",
      ],
      p2: [
        { t: "Indoor environmental quality research is consistent", href: SPACE_EN },
        ": temperature, ventilation, noise, light, and natural elements directly influence attention, fatigue, and your ability to restore. It’s not decoration. It’s part of how your brain works.",
      ],
      p3: "Coworking spaces also don’t create community just by existing. Recent studies show that putting people in the same place doesn’t automatically generate connections. People can be “working together but alone.” What matters are the conditions: the design, the facilitation, and above all whether the space has the energy you’re looking for in that moment.",
      p4: "The result is the familiar cycle: you follow the list, choose by price or reviews, and end up adapting to the place instead of the place adapting to you.",
    },
    context: {
      h2: "Context changes faster than the ranking",
      p1: [{ t: "In Medellín the difference between neighborhoods is already a useful first filter", href: RHYTHM_EN }, "."],
      areas: [
        {
          lead: "Laureles",
          body: [
            "tends to feel more local, walkable, and better value for longer stays. Spaces like Semilla (open on weekends, café + cowork mix) or Circular (La Casa Redonda, with a local entrepreneur pulse) usually attract a mix of people who live there or stay longer.",
          ],
        },
        {
          lead: "El Poblado and surroundings",
          body: [
            "concentrate more nomad density, options, and social energy. Atom House stands out for fast Wi-Fi and a friendly vibe; NOI for solid infrastructure and extended hours; Tinkko for flexible passes. It’s easier to “drop in” and find people, but also easier for noise and social flow to change the character of the place from one day to the next.",
          ],
        },
      ],
      p2: "That’s already context. But even inside the same neighborhood and the same space, the day matters:",
      moments: [
        "Early morning: more quiet, soft light, people in focus.",
        "After lunch: more movement, calls, possible saturation.",
        "Rainy afternoon: changes the dynamics of many cafés and spaces with terraces.",
        "Friday: more social energy almost everywhere.",
      ],
      p3: "Your intention also changes. One day you need deep work. Another you don’t want to be alone. Another you have calls and need free booths. The “best” on the ranking is rarely the best for all three.",
    },
    choose: {
      h2: "How to choose according to what you need today (not according to the list)",
      p1: "It’s not about abandoning rankings. It’s about using them as a starting point and then reading the real context.",
      p2: "Some practical signals:",
      items: [
        {
          lead: "Deep focus:",
          body: [
            "Prioritize spaces with quieter zones, good natural light without glare, and recent low-noise reports. In Laureles, Semilla or Circular often work well in the mornings. In Poblado, Atom House or NOI in early hours.",
          ],
        },
        {
          lead: "You need social energy or don’t want isolation:",
          body: [
            "Look for places with more movement and people working (not just passing through). Poblado concentrates more of that naturally.",
          ],
        },
        {
          lead: "Calls or meetings:",
          body: ["Check real-time booth availability, not just that they “exist.”"],
        },
        {
          lead: "You’re low on energy:",
          body: [
            "Spaces with plants, soft light, and less density tend to restore more. Sometimes a neighborhood change (Laureles if you were in Poblado, or vice versa) is enough.",
          ],
        },
      ],
      p3: "The key difference is information that arrives in real time: recent photos, occupancy and noise reports, or simply knowing what’s happening now. That turns a static list into something alive.",
    },
    fits: {
      h2: "From “the best coworking” to “the one that fits today”",
      p1: "Medellín already has the offer. What’s missing in most guides is the context layer: which space is aligned with your energy and your intention in this moment.",
      p2: "When that information exists, you stop fighting the environment. You choose with clarity. The day stops feeling half-done.",
      p3: [
        { t: "The right place isn’t the one that won the 2026 ranking", href: RIGHT_PLACE_EN },
        ". It’s the one that lets you thrive ",
        { t: "today", em: true },
        ".",
      ],
    },
    signoff: "Be where you thrive.",
    cta: [
      "Coffi shows you the real context of the spaces near you —noise, energy, who’s working— so you choose according to your day, not according to a list. ",
      { t: "Explore the map", href: COFFI_APP_URL },
      ".",
    ],
    related: { label: "Coffi Blog", ids: BEST_COWORKING_RELATED_IDS },
  },
};
