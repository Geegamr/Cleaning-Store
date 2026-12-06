import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { syncCanonical } from "./lib/seo";
import { languageForPath, routeFor } from "./lib/site";
import type { Language } from "./types";

export const LANG_STORAGE_KEY = "cruces-clean.lang";

const en = {
  meta: {
    title: "Cruces Clean Co. — House cleaning in Las Cruces, NM",
    description:
      "House cleaning in Las Cruces, NM. Small room $100–$150, medium room $200–$225, large room $270+. Prices confirmed before we start. Call or text (575) 235-2926.",
  },
  language: {
    label: "Language",
    en: "English",
    es: "Español",
    shortEn: "EN",
    shortEs: "ES",
  },
  skip: "Skip to content",
  location: {
    city: "Las Cruces",
    state: "New Mexico",
  },
  hours: "Monday–Saturday, 8am–6pm",
  announce: {
    label: "Current availability",
    booking: (month: string) => `Now booking ${month} cleans in Las Cruces`,
  },
  nav: {
    primary: "Primary",
    mobile: "Mobile",
    open: "Open menu",
    close: "Close menu",
    home: (name: string) => `${name} home`,
    items: [
      { href: "#pricing", label: "Prices" },
      { href: "#how", label: "How it works" },
      { href: "#areas", label: "Service area" },
      { href: "#faq", label: "FAQ" },
      { href: "#book", label: "Contact" },
    ],
  },
  header: {
    callPhone: (phone: string) => `Call ${phone}`,
    darkMode: "Dark mode",
    lightMode: "Light mode",
    light: "light",
    dark: "dark",
    themeTitle: (next: string) => `Switch to ${next} mode`,
  },
  hero: {
    kicker: "House cleaning in Las Cruces.",
    title: "Dust happens.",
    titleLine: "We handle it",
    sub: "House cleaning for the high desert — the caliche dust, the hard water, the windy weeks. Regular products, prices confirmed before we start, and a real person on the phone.",
    primary: "See prices",
    secondary: "How it works",
    exampleEstimate: "Example estimate",
    slipExampleNote: "An example of the quote you get by phone or text.",
    slipLiveNote: "Your current estimate. Confirm it by phone or text.",
  },
  trust: {
    label: "What to expect",
    items: [
      { title: "Confirmed price", copy: "Agreed before we start" },
      { title: "Regular products", copy: "Store-bought, nothing fancy" },
      { title: "Local", copy: "Las Cruces and Doña Ana County" },
      { title: "Call or text", copy: "A person answers" },
    ],
  },
  sizes: {
    small: {
      name: "Small room",
      short: "Small",
      desc: "Bathrooms, closets, small bedrooms.",
      add: "Add a small room",
      remove: "Remove a small room",
      quantity: "Small room quantity",
    },
    medium: {
      name: "Medium room",
      short: "Medium",
      desc: "Bedrooms, offices, dining rooms.",
      add: "Add a medium room",
      remove: "Remove a medium room",
      quantity: "Medium room quantity",
    },
    large: {
      name: "Large room",
      short: "Large",
      desc: "Kitchens, living rooms, open areas.",
      add: "Add a large room",
      remove: "Remove a large room",
      quantity: "Large room quantity",
    },
  },
  conditions: {
    normal: {
      name: "Normal",
      desc: "Picked up and maintained.",
    },
    extra: {
      name: "Extra dirty",
      desc: "Build-up, pet hair, or a while since the last clean.",
    },
    very: {
      name: "Very dirty",
      desc: "Heavy build-up, move-outs, big messes.",
    },
  },
  pricing: {
    title: "Priced by the room",
    lede: "This is an estimate; price may go up or down. This is only to give you a rough pay job.",
    roomsLabel: "How many rooms?",
    perRoom: "per room",
    flatFee: "flat",
    conditionLabel: "How dirty is it?",
    photoHint: "Don't know?",
    photoLink: "Send us a photo",
    photoSuffix: "— we'll tell you.",
    warningLabel: "Warning:",
    warning:
      "you could be charged extra if you pick these. Text us an image and let us decide the price.",
    noExtra: "No extra",
    estimateTitle: "Your estimate",
    viewEstimate: "View estimate",
    clear: "Clear",
    empty: "Add a room to see your price.",
    total: "Estimated total",
    confirmNote: "We confirm the final price on the phone, before we start.",
    deposit: "We take half first.",
    call: "Call",
    text: "Text this estimate",
    textEmpty: "Text us",
    copy: "Copy estimate",
    copied: "Copied",
    copyFailed: "Copy failed",
    dirtiness: "Dirtiness",
    rooms: (count: number) => `${count} room${count === 1 ? "" : "s"}`,
  },
  how: {
    title: "Three steps. One phone call",
    lede: "Build the estimate, call or text, and we clean. No forms, no email, no phone tag.",
    steps: [
      {
        title: "Build your estimate",
        copy: "Pick your room sizes and how dirty they are. The total updates as you go.",
      },
      {
        title: "Call or text us",
        copy: "Read us the estimate or just tell us what you need. We answer with a day and a time.",
      },
      {
        title: "We clean",
        copy: "We show up with regular products and supplies included, at the price we agreed on.",
      },
    ],
  },
  standards: {
    title: "Regular products. No labels to impress you",
    lede: "We use standard household cleaning products, the kind you can buy at any store in town. No “all-natural” claims and no specialty imports. What matters is that the room is clean when we leave.",
    promises: [
      {
        title: "Regular products",
        copy: "Store-bought cleaners, used correctly and carefully.",
      },
      {
        title: "Supplies included",
        copy: "Cloths, sponges, mop, bucket, and vacuum come with us.",
      },
      {
        title: "Confirmed price first",
        copy: "You hear the price before we start, not after.",
      },
      {
        title: "A real person",
        copy: "One phone number, answered by the people who clean.",
      },
    ],
    listTitle: "What we bring",
    listNote:
      "Would you rather we use your products? Leave them out and tell us when you call.",
    products: [
      "All-purpose cleaner",
      "Bathroom cleaner",
      "Glass cleaner",
      "Degreaser",
      "Microfiber cloths",
      "Mop and bucket",
      "Vacuum",
    ],
  },
  area: {
    title: "Based in Las Cruces. Not just passing through",
    lede: "We clean homes across most of Doña Ana County. If you're on the edge of our map, call and ask — we'll tell you straight.",
    panelTitle: "Las Cruces & Doña Ana County",
    checkAddress: "Call to check your address",
    copyTitle: "One team, one county",
    copy: [
      "We're based here, so the drive stays short and the schedule is easier to keep.",
      "Travel inside Las Cruces is included. Out toward Organ, Doña Ana, or the far East Mesa may add a small trip fee, and we'll say so before you book.",
    ],
    facts: {
      hours: "Hours",
      booking: "Booking",
      bookingValue: "Call or text",
      supplies: "Supplies",
      suppliesValue: "Included in every clean",
    },
  },
  reviews: {
    title: "No reviews yet",
    body: "We're new, and we haven't collected any reviews. We'd rather show nothing than make something up. When real customers leave real reviews, they'll appear here with their names.",
    ctaTitle: "Be one of our first customers",
    cta: "See prices",
  },
  faq: {
    title: "Questions we get before the first visit",
    lede: "Still unsure about something? Call or text",
    ledeEnd: "and a person will answer.",
    items: [
      {
        question: "How much does a clean cost?",
        answer:
          "Small rooms are $100–$150, medium rooms are $200–$225, and large rooms are $270+ per room. Dirtiness adds $0, $35, or $65 to the total. Call or text with your room sizes and we'll confirm the total.",
      },
      {
        question: "What does “dirtiness” mean?",
        answer:
          "Normal is a room that's picked up and maintained. Extra dirty means build-up, pet hair, or a while since the last clean. Very dirty is heavy build-up, a move-out, or a big mess. It's a flat charge for the clean, and we confirm it on the phone.",
      },
      {
        question: "What products do you use?",
        answer:
          "Regular household cleaning products from the store. No “all-natural” claims and no specialty products. If you'd rather we use yours, leave them out and tell us when you call.",
      },
      {
        question: "Do you bring supplies?",
        answer:
          "Yes. Cloths, sponges, mop, bucket, and vacuum come with us. Products are included in the price.",
      },
      {
        question: "How do I book?",
        answer:
          "Call or text the number on this page. Tell us the room sizes, how dirty they are, and the day you want. We confirm the price and the time on the phone. No forms and no email.",
      },
      {
        question: "Do I need to be home?",
        answer:
          "No. Tell us how to get in when you call — a key, a lockbox, or a code — and we'll confirm the plan before the visit.",
      },
      {
        question: "Which areas do you cover?",
        answer:
          "Las Cruces and most of Doña Ana County: Mesilla, Sonoma Ranch, Picacho Hills, the East Mesa, University Heights, and more. Outside that list, call and ask.",
      },
      {
        question: "What about pets?",
        answer:
          "Pets are fine. Tell us about nervous animals or heavy shedding when you call so we can plan for it.",
      },
    ],
  },
  contact: {
    title: "Call or text. That's the whole process",
    lede: "Tell us the room sizes, how dirty they are, and the day you want. We confirm the price and the time on the phone. No forms, no email.",
    call: (phone: string) => `Call ${phone}`,
    text: "Text this estimate",
    textEmpty: "Text us",
    copy: "Copy estimate",
    copied: "Copied",
    copyFailed: "Copy failed",
    hours: "Hours",
    area: "Service area",
    areaValue: "Las Cruces & Doña Ana County",
    voicemail:
      "If we don't pick up, leave a voicemail or send a text and we'll get back to you.",
    spanish: "Se habla español.",
  },
  message: {
    intro: "Hi, I'd like a cleaning.",
    empty: "Hi, I'd like a cleaning. Can you give me a price?\n\nName:",
    photoRequest:
      "Hi, I'd like a cleaning. I'm not sure how dirty it is — can I send you a photo?\n\nName:",
    total: "Estimated total",
    dirtiness: "Dirtiness",
    name: "Name:",
    address: "Address:",
    day: "Day that works:",
    copiedForText: (phone: string) =>
      `Message copied — paste it into a text to ${phone}.`,
    copyFailedForText: (phone: string) => `Couldn't copy the message. Text us at ${phone}.`,
  },
  footer: {
    blurb:
      "House cleaning in Las Cruces, New Mexico. Regular products, prices confirmed before we start, and a phone number that reaches a person.",
    prices: "Prices",
    company: "Company",
    links: {
      prices: "Room prices",
      how: "How it works",
      areas: "Service area",
      reviews: "Reviews",
      faq: "FAQ",
      contact: "Contact",
    },
    ctaTitle: "Ready when you are",
    ctaBody: "Call or text and we'll confirm the price.",
    ctaButton: (phone: string) => `Call ${phone}`,
    rights: (year: number) =>
      `© ${year} Cruces Clean Co. Locally owned in Las Cruces, New Mexico.`,
    disclaimer: "Prices are estimates until we confirm them on the phone.",
  },
};

export type Copy = typeof en;

const es: Copy = {
  meta: {
    title: "Cruces Clean Co. — Limpieza de casas en Las Cruces, NM",
    description:
      "Limpieza de casas en Las Cruces, NM. Cuarto chico $100–$150, mediano $200–$225, grande $270+. Precios confirmados antes de empezar. Llama o texto (575) 235-2926.",
  },
  language: {
    label: "Idioma",
    en: "English",
    es: "Español",
    shortEn: "EN",
    shortEs: "ES",
  },
  skip: "Saltar al contenido",
  location: {
    city: "Las Cruces",
    state: "Nuevo México",
  },
  hours: "Lunes a sábado, 8 a.m.–6 p.m.",
  announce: {
    label: "Disponibilidad actual",
    booking: (month: string) => `Agendando limpiezas de ${month} en Las Cruces`,
  },
  nav: {
    primary: "Principal",
    mobile: "Móvil",
    open: "Abrir menú",
    close: "Cerrar menú",
    home: (name: string) => `${name} inicio`,
    items: [
      { href: "#pricing", label: "Precios" },
      { href: "#how", label: "Cómo funciona" },
      { href: "#areas", label: "Zona de servicio" },
      { href: "#faq", label: "Preguntas" },
      { href: "#book", label: "Contacto" },
    ],
  },
  header: {
    callPhone: (phone: string) => `Llama al ${phone}`,
    darkMode: "Modo oscuro",
    lightMode: "Modo claro",
    light: "claro",
    dark: "oscuro",
    themeTitle: (next: string) => `Cambiar a modo ${next}`,
  },
  hero: {
    kicker: "Limpieza de casas en Las Cruces.",
    title: "El polvo llega.",
    titleLine: "Nosotros también",
    sub: "Limpieza de casas para el desierto: el polvo, el agua dura, las semanas de viento. Productos regulares, precios confirmados antes de empezar y una persona real al teléfono.",
    primary: "Ver precios",
    secondary: "Cómo funciona",
    exampleEstimate: "Estimado de ejemplo",
    slipExampleNote: "Un ejemplo del presupuesto que recibes por teléfono o texto.",
    slipLiveNote: "Tu estimado actual. Confírmalo por teléfono o texto.",
  },
  trust: {
    label: "Qué esperar",
    items: [
      { title: "Precio confirmado", copy: "Se acuerda antes de empezar" },
      { title: "Productos regulares", copy: "De tienda, sin etiquetas raras" },
      { title: "De aquí", copy: "Las Cruces y el condado de Doña Ana" },
      { title: "Llama o escribe", copy: "Contesta una persona" },
    ],
  },
  sizes: {
    small: {
      name: "Cuarto chico",
      short: "Chico",
      desc: "Baños, clósets, recámaras chicas.",
      add: "Agregar un cuarto chico",
      remove: "Quitar un cuarto chico",
      quantity: "Cantidad de cuartos chicos",
    },
    medium: {
      name: "Cuarto mediano",
      short: "Mediano",
      desc: "Recámaras, oficinas, comedores.",
      add: "Agregar un cuarto mediano",
      remove: "Quitar un cuarto mediano",
      quantity: "Cantidad de cuartos medianos",
    },
    large: {
      name: "Cuarto grande",
      short: "Grande",
      desc: "Cocinas, salas, áreas abiertas.",
      add: "Agregar un cuarto grande",
      remove: "Quitar un cuarto grande",
      quantity: "Cantidad de cuartos grandes",
    },
  },
  conditions: {
    normal: {
      name: "Normal",
      desc: "Recogido y al día.",
    },
    extra: {
      name: "Extra sucio",
      desc: "Suciedad acumulada, pelo de mascota o tiempo sin limpiar.",
    },
    very: {
      name: "Muy sucio",
      desc: "Mucha suciedad, mudanzas, desastres.",
    },
  },
  pricing: {
    title: "Precio por cuarto",
    lede: "Este es un precio estimado: puede subir o bajar. Solo es para darte una idea aproximada de lo que pagarías por el trabajo.",
    roomsLabel: "¿Cuántos cuartos?",
    perRoom: "por cuarto",
    flatFee: "en total",
    conditionLabel: "¿Qué tan sucio está?",
    photoHint: "¿No sabes?",
    photoLink: "Mándanos una foto",
    photoSuffix: "y te decimos.",
    warningLabel: "Advertencia:",
    warning:
      "podrías pagar extra si eliges estos niveles. Mándanos una imagen y nosotros decidimos el precio.",
    noExtra: "Sin cargo extra",
    estimateTitle: "Tu estimado",
    viewEstimate: "Ver estimado",
    clear: "Borrar",
    empty: "Agrega un cuarto para ver tu precio.",
    total: "Total estimado",
    confirmNote: "Confirmamos el precio final por teléfono, antes de empezar.",
    deposit: "Pedimos la mitad por adelantado.",
    call: "Llamar al",
    text: "Enviar este estimado",
    textEmpty: "Mándanos un texto",
    copy: "Copiar estimado",
    copied: "Copiado",
    copyFailed: "No se pudo copiar",
    dirtiness: "Suciedad",
    rooms: (count: number) => `${count} cuarto${count === 1 ? "" : "s"}`,
  },
  how: {
    title: "Tres pasos. Una llamada",
    lede: "Arma el estimado, llama o manda texto, y limpiamos. Sin formularios, sin correo, sin llamadas perdidas.",
    steps: [
      {
        title: "Arma tu estimado",
        copy: "Elige el tamaño de los cuartos y qué tan sucios están. El total se actualiza solo.",
      },
      {
        title: "Llama o mándanos texto",
        copy: "Pásanos el estimado o cuéntanos qué necesitas. Te respondemos con día y hora.",
      },
      {
        title: "Limpiamos",
        copy: "Llegamos con productos regulares y todo incluido, al precio que acordamos.",
      },
    ],
  },
  standards: {
    title: "Productos regulares. Sin etiquetas de moda",
    lede: "Usamos productos de limpieza de casa, de los que se compran en cualquier tienda de aquí. Sin promesas de “todo natural” ni productos importados. Lo que importa es que el cuarto quede limpio cuando nos vamos.",
    promises: [
      {
        title: "Productos regulares",
        copy: "Limpiadores de tienda, usados bien y con cuidado.",
      },
      {
        title: "Todo incluido",
        copy: "Traemos trapos, esponjas, trapeador, cubeta y aspiradora.",
      },
      {
        title: "Precio confirmado",
        copy: "Sabes el precio antes de que empecemos, no después.",
      },
      {
        title: "Una persona real",
        copy: "Un teléfono donde contestan quienes limpian.",
      },
    ],
    listTitle: "Lo que llevamos",
    listNote:
      "¿Prefieres que usemos tus productos? Déjalos listos y avísanos al llamar.",
    products: [
      "Limpiador multiusos",
      "Limpiador de baño",
      "Limpiador de vidrios",
      "Desengrasante",
      "Trapos de microfibra",
      "Trapeador y cubeta",
      "Aspiradora",
    ],
  },
  area: {
    title: "De Las Cruces. No estamos de paso",
    lede: "Limpiamos casas en casi todo el condado de Doña Ana. Si estás en el borde del mapa, llama y pregunta: te decimos la verdad.",
    panelTitle: "Las Cruces y el condado de Doña Ana",
    checkAddress: "Llama para confirmar tu dirección",
    copyTitle: "Un equipo, un condado",
    copy: [
      "Estamos aquí, así que los traslados son cortos y el horario es más fácil de cumplir.",
      "Dentro de Las Cruces no cobramos traslado. Hacia Organ, Doña Ana o el East Mesa lejano puede haber un cargo pequeño, y te lo decimos antes de agendar.",
    ],
    facts: {
      hours: "Horario",
      booking: "Cómo agendar",
      bookingValue: "Llama o manda texto",
      supplies: "Productos",
      suppliesValue: "Incluidos en cada limpieza",
    },
  },
  reviews: {
    title: "Todavía no hay reseñas",
    body: "Somos nuevos y no tenemos reseñas. Preferimos no mostrar nada antes que inventar algo. Cuando clientes reales dejen las suyas, van a aparecer aquí con su nombre.",
    ctaTitle: "Sé de nuestros primeros clientes",
    cta: "Ver precios",
  },
  faq: {
    title: "Preguntas antes de la primera visita",
    lede: "¿Todavía tienes dudas? Llama o manda texto al",
    ledeEnd: "y te contesta una persona.",
    items: [
      {
        question: "¿Cuánto cuesta una limpieza?",
        answer:
          "Un cuarto chico cuesta $100–$150, uno mediano $200–$225 y uno grande $270+ por cuarto. La suciedad agrega $0, $35 o $65 al total. Llama o manda texto con los tamaños de tus cuartos y te confirmamos el total.",
      },
      {
        question: "¿Qué significa el nivel de suciedad?",
        answer:
          "Normal es un cuarto recogido y al día. Extra sucio es suciedad acumulada, pelo de mascota o tiempo sin limpiar. Muy sucio es mucha suciedad, una mudanza o un desastre. Se cobra una sola vez por la limpieza y lo confirmamos por teléfono.",
      },
      {
        question: "¿Qué productos usan?",
        answer:
          "Productos de limpieza regulares, de tienda. Sin promesas de “todo natural” ni productos especializados. Si prefieres que usemos los tuyos, déjalos listos y avísanos al llamar.",
      },
      {
        question: "¿Traen sus propios productos?",
        answer:
          "Sí. Traemos trapos, esponjas, trapeador, cubeta y aspiradora. Los productos van incluidos en el precio.",
      },
      {
        question: "¿Cómo agendo?",
        answer:
          "Llama o manda texto al número de esta página. Dinos los tamaños de los cuartos, qué tan sucios están y el día que quieres. Confirmamos precio y hora por teléfono. Sin formularios ni correo.",
      },
      {
        question: "¿Tengo que estar en casa?",
        answer:
          "No. Dinos cómo entrar al llamar (llave, caja con código o código) y confirmamos el plan antes de la visita.",
      },
      {
        question: "¿Qué zonas cubren?",
        answer:
          "Las Cruces y casi todo el condado de Doña Ana: Mesilla, Sonoma Ranch, Picacho Hills, East Mesa, University Heights y más. Si estás fuera de la lista, llama y pregunta.",
      },
      {
        question: "¿Y las mascotas?",
        answer:
          "No hay problema. Dinos si hay animales nerviosos o mucho pelo al llamar para planear la limpieza.",
      },
    ],
  },
  contact: {
    title: "Llama o manda texto. Así de simple",
    lede: "Dinos los tamaños de los cuartos, qué tan sucios están y el día que quieres. Confirmamos precio y hora por teléfono. Sin formularios ni correo.",
    call: (phone: string) => `Llama al ${phone}`,
    text: "Enviar este estimado",
    textEmpty: "Mándanos un texto",
    copy: "Copiar estimado",
    copied: "Copiado",
    copyFailed: "No se pudo copiar",
    hours: "Horario",
    area: "Zona",
    areaValue: "Las Cruces y el condado de Doña Ana",
    voicemail:
      "Si no contestamos, deja un mensaje de voz o manda un texto y te respondemos.",
    spanish: "Se habla español.",
  },
  message: {
    intro: "Hola, quiero una limpieza.",
    empty: "Hola, quiero una limpieza. ¿Me pueden dar un precio?\n\nNombre:",
    photoRequest:
      "Hola, quiero una limpieza. No estoy seguro de qué tan sucio está. ¿Les mando una foto?\n\nNombre:",
    total: "Total estimado",
    dirtiness: "Suciedad",
    name: "Nombre:",
    address: "Dirección:",
    day: "Día que me acomoda:",
    copiedForText: (phone: string) =>
      `Mensaje copiado — pégalo en un texto al ${phone}.`,
    copyFailedForText: (phone: string) => `No se pudo copiar. Mándanos un texto al ${phone}.`,
  },
  footer: {
    blurb:
      "Limpieza de casas en Las Cruces, Nuevo México. Productos regulares, precios confirmados antes de empezar y un teléfono donde contesta una persona.",
    prices: "Precios",
    company: "Empresa",
    links: {
      prices: "Precios por cuarto",
      how: "Cómo funciona",
      areas: "Zona de servicio",
      reviews: "Reseñas",
      faq: "Preguntas",
      contact: "Contacto",
    },
    ctaTitle: "Cuando quieras",
    ctaBody: "Llama o manda texto y confirmamos el precio.",
    ctaButton: (phone: string) => `Llama al ${phone}`,
    rights: (year: number) =>
      `© ${year} Cruces Clean Co. Negocio local en Las Cruces, Nuevo México.`,
    disclaimer: "Los precios son estimados hasta confirmarlos por teléfono.",
  },
};

const DICTIONARIES: Record<Language, Copy> = { en, es };

interface I18nValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Copy;
}

const I18nContext = createContext<I18nValue | null>(null);

/** The URL decides the language: /en/ and the root are English, /es/ is Spanish. */
function detectLanguage(): Language {
  try {
    const { pathname, search } = window.location;
    // Dev serves one entry, so the query and the saved choice both count there.
    if (import.meta.env.DEV) {
      const requested = new URLSearchParams(search).get("lang");
      if (requested === "es" || requested === "en") return requested;
      if (localStorage.getItem(LANG_STORAGE_KEY) === "es") return "es";
      return "en";
    }
    return languageForPath(pathname);
  } catch {
    // Fall through to English.
  }
  return "en";
}

interface LanguageProviderProps {
  children: ReactNode;
  /** Prerendering passes the page's language so the static markup is correct. */
  initialLanguage?: Language;
}

export function LanguageProvider({ children, initialLanguage }: LanguageProviderProps) {
  const [lang, setLang] = useState<Language>(() => initialLanguage ?? detectLanguage());
  const t = DICTIONARIES[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.meta.description);

    syncCanonical(lang);

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Storage is a convenience, not a requirement.
    }

    // Point the address bar at this language's page; each has its own HTML.
    const url = new URL(window.location.href);
    url.searchParams.delete("lang");
    if (import.meta.env.DEV) {
      // One entry in dev, so the query carries the language there.
      if (lang === "es") url.searchParams.set("lang", "es");
    } else if (languageForPath(url.pathname) !== lang) {
      // The root already serves English, so only move between the two pages.
      url.pathname = routeFor(lang);
    }
    window.history.replaceState(null, "", url);
  }, [lang, t]);

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside LanguageProvider");
  return value;
}

/** The prerender step needs the same head copy the components render. */
export function getMeta(lang: Language) {
  return DICTIONARIES[lang].meta;
}
