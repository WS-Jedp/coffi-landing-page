import type { BlogPostData } from "@/lib/blog-seo";
import { SITE_URL, blogPostPath, getBlogPost } from "@/lib/seo/routes";

// Shared data for the EN/ES pair:
// /blog/your-productivity-depends-on-your-environment  <->  /es/blog/tu-productividad-depende-del-ambiente
// Body copy is verbatim from the approved post. Only the visual layout is ours.

export type ProductivityEnvironmentLang = "en" | "es";

const POST_ID = "your-productivity-depends-on-your-environment";

export const PRODUCTIVITY_ENVIRONMENT_SLUGS: Record<ProductivityEnvironmentLang, string> = getBlogPost(POST_ID).slugs;

export const PRODUCTIVITY_ENVIRONMENT_BASE_URL = SITE_URL;

// next-intl uses localePrefix "as-needed": English is served without /en.
export function productivityEnvironmentLocalePrefix(lang: ProductivityEnvironmentLang) {
  return lang === "en" ? "" : "/es";
}

export function productivityEnvironmentPath(lang: ProductivityEnvironmentLang) {
  return `${productivityEnvironmentLocalePrefix(lang)}/blog/${PRODUCTIVITY_ENVIRONMENT_SLUGS[lang]}`;
}

export function productivityEnvironmentUrl(lang: ProductivityEnvironmentLang) {
  return `${PRODUCTIVITY_ENVIRONMENT_BASE_URL}${productivityEnvironmentPath(lang)}`;
}

// Meta titles are the approved short ones, used whole verbatim.
export const PRODUCTIVITY_ENVIRONMENT_META_TITLE: Record<ProductivityEnvironmentLang, string> = {
  en: "Your Productivity Doesn't Depend on Your Discipline",
  es: "Tu productividad no depende de tu disciplina",
};

const PRODUCTIVITY_ENVIRONMENT_TITLE: Record<ProductivityEnvironmentLang, string> = {
  en: "Your Productivity Doesn't Depend on Your Discipline",
  es: "Tu productividad no depende de tu disciplina",
};

const PRODUCTIVITY_ENVIRONMENT_H1: Record<ProductivityEnvironmentLang, string> = {
  en: "Your productivity doesn’t depend on your discipline. It depends on the environment you’re in right now",
  es: "Tu productividad no depende de tu disciplina. Depende del ambiente en el que estás ahora",
};

export interface ProductivityEnvironmentImage {
  src: string;
  width: number;
  height: number;
}

const IMG_DIR = "/assets/images/blog/productivity-environment";
export const PRODUCTIVITY_ENVIRONMENT_IMAGES = {
  hero: { src: `${IMG_DIR}/cafe-vs-focus-booth-hero.webp`, width: 1168, height: 784 },
  og: { src: `${IMG_DIR}/cafe-vs-focus-booth-og.jpg`, width: 1200, height: 630 },
  terrace: { src: `${IMG_DIR}/laptop-terrace-medellin-view.webp`, width: 1168, height: 784 },
};

const shared = {
  title: PRODUCTIVITY_ENVIRONMENT_TITLE,
  description: {
    en: "The place you work from today shapes your output more than your to-do list. Recent research on high-performing teams, noise, light, and context — and why in Medellín the usual café isn’t always the right one.",
    es: "El lugar donde trabajas hoy decide más que tu lista de tareas. Investigación reciente sobre equipos de alto rendimiento, ruido, luz y contexto — y por qué en Medellín el café de siempre no siempre es el correcto.",
  },
  keywords: {
    en: [
      "productivity and environment",
      "focus and workspace",
      "deep work",
      "remote work Medellín",
      "high-performing teams research",
      "noise and concentration",
      "best café to work from Laureles",
      "coworking Medellín",
      "work-friendly cafés Medellín",
      "real-time workspace context",
      "Coffi",
    ],
    es: [
      "productividad y ambiente",
      "foco y espacio de trabajo",
      "trabajo profundo",
      "trabajo remoto Medellín",
      "investigación equipos de alto rendimiento",
      "ruido y concentración",
      "mejor café para trabajar Laureles",
      "coworking Medellín",
      "cafés para trabajar en Medellín",
      "contexto en tiempo real espacios de trabajo",
      "Coffi",
    ],
  },
  publishDate: getBlogPost(POST_ID).publishDate,
  lastModified: getBlogPost(POST_ID).lastModified,
  category: "Workspace Guide",
  author: { name: "Coffi Team", url: "https://coffi.com.co/about-us" },
  image: `${PRODUCTIVITY_ENVIRONMENT_BASE_URL}${PRODUCTIVITY_ENVIRONMENT_IMAGES.og.src}`,
};

export function productivityEnvironmentBlogData(lang: ProductivityEnvironmentLang): BlogPostData {
  return {
    ...shared,
    slug: PRODUCTIVITY_ENVIRONMENT_SLUGS[lang],
    // ~700 words at 200 wpm (~5 min). Same value as the registry card.
    readingTime: lang === "es" ? "5 min de lectura" : "5 min read",
  };
}

// Rich text segment: plain string, or a styled/linked fragment.
export type Seg = string | { t: string; href?: string; em?: boolean; strong?: boolean };
export type Rich = Seg[];

export interface ProductivityEnvironmentCopy {
  h1: string;
  // First paragraph of the body, shown as the hero lead (not repeated below).
  lead: string;
  dateLabel: string;
  readingTimeLabel: string;
  alt: { hero: string; terrace: string };
  intro: { p1: string };
  research: { h2: string; paras: Rich[] };
  cafe: { h2: string; p1: string; p2: string; p3: string };
  protect: { h2: string; p1: string; items: Rich[]; p2: string; p3: Rich };
  context: { h2: string; p1: string; p2: string; p3: string; p4: Rich };
  signoff: string;
  cta: Rich;
  related: { label: string; ids: string[] };
}

export const COFFI_APP_URL = "https://app.coffi.com.co";

const RIGHT_PLACE_ES = blogPostPath(getBlogPost("the-right-place-today-isnt-the-usual-one"), "es");
const RIGHT_PLACE_EN = blogPostPath(getBlogPost("the-right-place-today-isnt-the-usual-one"), "en");
const COWORKING_ES = blogPostPath(getBlogPost("dont-look-for-the-best-coworking-in-medellin"), "es");
const COWORKING_EN = blogPostPath(getBlogPost("dont-look-for-the-best-coworking-in-medellin"), "en");
const FOCUS_ES = blogPostPath(getBlogPost("you-only-get-2-3-hours-of-real-focus-a-day"), "es");
const FOCUS_EN = blogPostPath(getBlogPost("you-only-get-2-3-hours-of-real-focus-a-day"), "en");

export const PRODUCTIVITY_ENVIRONMENT_RELATED_IDS = [
  "you-only-get-2-3-hours-of-real-focus-a-day",
  "the-right-place-today-isnt-the-usual-one",
  "dont-look-for-the-best-coworking-in-medellin",
];

export const PRODUCTIVITY_ENVIRONMENT_COPY: Record<ProductivityEnvironmentLang, ProductivityEnvironmentCopy> = {
  es: {
    h1: PRODUCTIVITY_ENVIRONMENT_H1.es,
    lead: "Llegaste al mismo café de siempre en Laureles. El Wi-Fi está bien. El café también. Pero a las dos horas sientes que estás peleando con el ruido de fondo, con las conversaciones, con esa mesa que no es del todo tuya. No es que te falte disciplina. Es que el ambiente no coincide con lo que necesitas hoy.",
    dateLabel: "4 de noviembre de 2026",
    readingTimeLabel: "5 min",
    alt: {
      hero: "Escena dividida: a la izquierda un café concurrido lleno de plantas con gente conversando en las mesas; a la derecha una cabina de foco silenciosa con luz morada donde un hombre trabaja en su laptop",
      terrace: "Laptop sobre una mesa de madera en una terraza rodeada de plantas, con vista a los edificios y montañas de Medellín con luz cálida",
    },
    intro: {
      p1: "La ciencia lleva años diciéndolo. El contexto no es un detalle decorativo. Es una de las fuerzas más potentes que moldean tu foco, tu energía y tus resultados. Y en 2026, con datos más claros que nunca, queda evidente: los equipos y las personas que mejor rinden no son las que más se esfuerzan. Son las que protegen el ambiente adecuado.",
    },
    research: {
      h2: "Lo que realmente distingue a los equipos de alto rendimiento",
      paras: [
        ["En 2026, Ron Friedman y su equipo analizaron a más de 6.000 knowledge workers. Buscaban qué diferenciaba a los equipos excepcionales (los “superteams”) del resto. Miraron gimnasios, salas de colaboración, mesas de ping-pong, café gratis, oficinas privadas. Más de 20 amenities."],
        ["Solo uno apareció de forma consistente: ", { t: "un lugar quieto donde poder concentrarse sin interrupciones", strong: true }, "."],
        ["Los miembros de esos equipos de alto rendimiento tenían un 52 % más de probabilidad de reportar acceso a un espacio de foco real. Y no era solo percepción. Trabajaban en bloques ininterrumpidos de promedio 106 minutos, frente a 77 minutos en equipos promedio. La diferencia no estaba en “más colaboración”. Estaba en poder proteger el tiempo de pensamiento profundo."],
        ["Esto importa especialmente cuando trabajas remoto o híbrido. Un meta-análisis de 82 estudios publicado en 2026 encontró que el trabajo desde casa tiene un efecto positivo pequeño pero real en la productividad — sobre todo en modalidad híbrida. Pero el efecto es ", { t: "context-dependent", strong: true }, ". No es el home office en abstracto. Es el entorno concreto en el que estás cuando intentas hacer el trabajo."],
        ["Ruido, densidad de gente, calidad de la luz, incluso olores, cambian tu rendimiento cognitivo. Estudios recientes muestran que ciertos aromas (romero, limón, menta) mejoran scores en tareas cognitivas, y que el ruido de conversaciones inteligibles es especialmente costoso para la concentración y el razonamiento verbal. El ambiente no es neutral. Te está empujando o frenando todo el tiempo."],
      ],
    },
    cafe: {
      h2: "El mismo café no es el mismo café",
      p1: "En Medellín esto se siente con claridad. Pergamino puede ser perfecto un martes a las 9:30 a.m. y un desastre a las 12:30. Bistrea en Belén o algunos spots más tranquilos en Laureles tienden a sostener mejor el foco. Hotel lobbies se han vuelto el truco de quienes necesitan silencio garantizado. No es que unos sean “mejores” que otros. Es que sirven para cosas distintas.",
      p2: "Un día necesitas silencio profundo para escribir o diseñar. Al día siguiente necesitas un poco de energía de fondo para brainstorming o llamadas. Al otro, quieres un espacio con gente similar para no sentirte solo. Si siempre eliges el mismo lugar por costumbre, estás apostando a que tu necesidad de hoy coincida con el promedio de ese espacio. Casi nunca ocurre.",
      p3: "Los remote workers en la ciudad lo viven: horas perdidas en el café equivocado, Wi-Fi que falla justo cuando lo necesitas, o ese vibe que te drena en vez de alimentarte. No es falta de disciplina. Es falta de contexto en tiempo real.",
    },
    protect: {
      h2: "Cómo proteger el ambiente que realmente necesitas",
      p1: "Los equipos de alto rendimiento no esperan a que el lugar perfecto aparezca. Lo diseñan activamente:",
      items: [
        [{ t: "Bloques de foco protegidos", href: FOCUS_ES }, " (sin mensajes, sin interrupciones)."],
        ["Días o franjas sin reuniones."],
        ["Espacios (o momentos) donde el ruido y la densidad están bajo control."],
      ],
      p2: "Tú puedes hacer lo mismo, aunque no tengas oficina fija. La pregunta no es “¿dónde trabajo hoy?”. Es “¿qué necesito hoy y qué espacio en la ciudad me lo da ahora?”.",
      p3: [
        "Eso implica ",
        { t: "mirar más allá de la lista estática de Google Maps", href: COWORKING_ES },
        ". Significa saber, en el momento, si un lugar está lleno, silencioso, con buena conexión, o con el tipo de energía que encaja con tu tarea. Significa poder cambiar de sitio cuando el contexto cambia — porque cambia.",
      ],
    },
    context: {
      h2: "El contexto es la infraestructura que faltaba",
      p1: "Durante años el trabajo remoto nos dio libertad de lugar, pero no nos dio la inteligencia para elegir bien. Terminamos improvisando. Probando. Perdiendo horas en el ambiente incorrecto. Y luego nos culpamos por no ser más disciplinados.",
      p2: "La evidencia de 2026 es clara: el ambiente moldea resultados. Los mejores equipos lo protegen. Los remote workers que prosperan no son los que se quedan en el mismo café de siempre. Son los que saben leer lo que necesitan hoy y encuentran el espacio que lo entrega.",
      p3: "Eso es exactamente lo que Coffi hace: matching en tiempo real según tu contexto (intención, energía, tipo de trabajo) y las condiciones reales del espacio (ruido, densidad, vibe, Wi-Fi). No listas estáticas. Contexto vivo.",
      p4: [
        "Porque ",
        { t: "el lugar correcto hoy no es el de siempre", href: RIGHT_PLACE_ES },
        ". Y tu productividad no depende de cuánto te esfuerces. Depende de dónde estés.",
      ],
    },
    signoff: "Be where you thrive.",
    cta: [
      "Investigación clave: HBR / Superteams study (Friedman et al., 2026) sobre 6.000+ knowledge workers; meta-análisis Mang & Anwar (ILR Review, 2026); estudios sobre aromas y ruido en entornos de trabajo (ScienceDirect 2025-2026); observaciones locales de cafés y espacios en Medellín.",
    ],
    related: { label: "Blog Coffi", ids: PRODUCTIVITY_ENVIRONMENT_RELATED_IDS },
  },
  en: {
    h1: PRODUCTIVITY_ENVIRONMENT_H1.en,
    lead: "You walked into the same café in Laureles. The Wi-Fi is fine. The coffee is too. But two hours in, you’re fighting background noise, conversations, and a table that doesn’t fully feel like yours. It’s not that you lack discipline. It’s that the environment doesn’t match what you need today.",
    dateLabel: "November 4, 2026",
    readingTimeLabel: "5 min",
    alt: {
      hero: "Split scene: on the left a busy café full of plants with people talking at tables; on the right a quiet purple-lit focus booth where a man works on his laptop",
      terrace: "Laptop on a wooden table on a terrace surrounded by plants, overlooking Medellín's buildings and mountains in warm light",
    },
    intro: {
      p1: "Science has been saying this for years. Context isn’t a decorative detail. It’s one of the strongest forces shaping your focus, your energy, and your results. And in 2026, with clearer data than ever, it’s obvious: the people and teams who perform best aren’t the ones who try harder. They’re the ones who protect the right environment.",
    },
    research: {
      h2: "What actually separates high-performing teams",
      paras: [
        ["In 2026, Ron Friedman and his team studied more than 6,000 knowledge workers. They wanted to know what set exceptional teams (“superteams”) apart from the rest. They looked at gyms, collaboration rooms, ping-pong tables, free coffee, private offices. More than 20 amenities."],
        ["Only one showed up consistently: ", { t: "a quiet place where people could concentrate without interruptions", strong: true }, "."],
        ["Members of those high-performing teams were 52% more likely to report access to real focus space. And it wasn’t just perception. They worked in uninterrupted blocks averaging 106 minutes, versus 77 minutes on average teams. The difference wasn’t “more collaboration.” It was the ability to protect deep thinking time."],
        ["This matters especially when you work remotely or hybrid. A 2026 meta-analysis of 82 studies found that working from home has a small but real positive effect on productivity — particularly in hybrid setups. But the effect is ", { t: "context-dependent", strong: true }, ". It’s not home office in the abstract. It’s the specific environment you’re in when you try to do the work."],
        ["Noise, crowd density, light quality, even scents change cognitive performance. Recent studies show that certain aromas (rosemary, lemon, mint) improve scores on cognitive tasks, and that intelligible conversation noise is especially costly for concentration and verbal reasoning. The environment is never neutral. It’s either pushing you forward or holding you back."],
      ],
    },
    cafe: {
      h2: "The same café isn’t the same café",
      p1: "In Medellín this is obvious. Pergamino can be perfect on a Tuesday at 9:30 a.m. and a disaster at 12:30. Bistrea in Belén or some quieter spots in Laureles tend to hold focus better. Hotel lobbies have become the hack for people who need guaranteed quiet. It’s not that some places are “better” than others. They serve different needs.",
      p2: "One day you need deep silence to write or design. The next you need a bit of background energy for brainstorming or calls. The day after that you want a space with similar people so you don’t feel alone. If you always pick the same place out of habit, you’re betting that today’s need matches that space’s average. It almost never does.",
      p3: "Remote workers in the city live this: hours lost in the wrong café, Wi-Fi that drops right when you need it, or a vibe that drains you instead of feeding you. It’s not a lack of discipline. It’s a lack of real-time context.",
    },
    protect: {
      h2: "How to protect the environment you actually need",
      p1: "High-performing teams don’t wait for the perfect place to appear. They actively design for it:",
      items: [
        [{ t: "Protected focus blocks", href: FOCUS_EN }, " (no messages, no interruptions)."],
        ["Meeting-free days or windows."],
        ["Spaces (or moments) where noise and density stay under control."],
      ],
      p2: "You can do the same even without a fixed office. The question isn’t “Where do I work today?” It’s “What do I need today, and which space in the city is giving me that right now?”",
      p3: [
        "That means ",
        { t: "looking beyond static Google Maps lists", href: COWORKING_EN },
        ". It means knowing, in the moment, whether a place is full, quiet, well-connected, or carrying the kind of energy that fits your task. It means being able to move when the context changes — because it does.",
      ],
    },
    context: {
      h2: "Context is the infrastructure that was missing",
      p1: "For years remote work gave us freedom of place, but not the intelligence to choose well. We ended up improvising. Testing. Losing hours in the wrong environment. Then blaming ourselves for not being more disciplined.",
      p2: "The 2026 evidence is clear: environment shapes results. The best teams protect it. The remote workers who thrive aren’t the ones who stay in the same café every day. They’re the ones who can read what they need today and find the space that delivers it.",
      p3: "That’s exactly what Coffi does: real-time matching based on your context (intent, energy, type of work) and the actual conditions of the space (noise, density, vibe, Wi-Fi). Not static lists. Living context.",
      p4: [
        "Because ",
        { t: "the right place today isn’t the usual one", href: RIGHT_PLACE_EN },
        ". And your productivity doesn’t depend on how hard you push. It depends on where you are.",
      ],
    },
    signoff: "Be where you thrive.",
    cta: [
      "Key research: HBR / Superteams study (Friedman et al., 2026) on 6,000+ knowledge workers; Mang & Anwar meta-analysis (ILR Review, 2026); studies on aromas and noise in work environments (ScienceDirect 2025-2026); local observations of cafés and spaces in Medellín.",
    ],
    related: { label: "Coffi Blog", ids: PRODUCTIVITY_ENVIRONMENT_RELATED_IDS },
  },
};
