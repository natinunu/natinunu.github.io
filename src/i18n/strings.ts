import type { Locale } from "./LanguageProvider";

/** UI copy keyed by locale. */
export const STRINGS: Record<
  Locale,
  {
    navWork: string;
    navAbout: string;
    footerLinkedIn: string;
    footerCopyright: string;
    workDocTitle: string;
    aboutDocTitle: string;
    projectDocTitleSuffix: string;
    projectNotFound: string;
    projectNotFoundTitle: string;
    metaDate: string;
    metaRole: string;
    heroIntroVisuallyHidden: string;
    heroTextLead: string;
    heroLine: string;
    heroTextTail: string;
    heroHint: string;
    workHeading: string;
    workDates: string;
    openProjectAria: string;
    placeholderVisual: string;
    aboutHeading: string;
    langAria: string;
    langMenuLabel: string;
    addImagePlaceholder: string;
    seeMoreWork: string;
    unlockPasswordPlaceholder: string;
    unlockSubmit: string;
    unlockError: string;
    aboutSections: { label: string; content: string }[];
    blockTitle: Record<string, string>;
  }
> = {
  en: {
    navWork: "Work",
    navAbout: "About",
    footerLinkedIn: "LinkedIn",
    footerCopyright: "© 2026",
    workDocTitle: "Work | Natwork — Nati Medina",
    aboutDocTitle: "About | Natwork — Nati Medina",
    projectDocTitleSuffix: "| Nati Medina",
    projectNotFound: "This project does not exist.",
    projectNotFoundTitle: "Project | Nati Medina",
    metaDate: "Date",
    metaRole: "Role",
    heroIntroVisuallyHidden: "Introduction",
    heroTextLead: "I am Nati, a product & graphic designer",
    heroLine: "based in Chile",
    heroTextTail: ", working on interface design & user experience.",
    heroHint: "Scroll down to see my work!",
    workHeading: "Work",
    workDates: "2019 — 2026",
    openProjectAria: "open project",
    placeholderVisual: "Project visual",
    aboutHeading: "About",
    langAria: "Language",
    langMenuLabel: "Choose language",
    addImagePlaceholder: "Add image",
    seeMoreWork: "See more of my work",
    unlockPasswordPlaceholder: "Password",
    unlockSubmit: "Unlock",
    unlockError: "Incorrect password",
    aboutSections: [
      {
        label: "Profile",
        content:
          "I'm a product designer based in Chile. Since 2019 I've designed mobile shopping and promotions experiences, including work for Uber Eats and Cornershop. I like making complex things feel simple.",
      },
      {
        label: "Experience",
        content: [
          "At Uber Eats I worked on how people browse menus, choose quantities and use offers, including the logic behind offers across multiple products. At Cornershop I led the design of its first promotions system on iOS and Android.",
          "I've also worked on projects for Itaú, Caja Los Andes, SERNAC (Chile's consumer protection agency) and Coordinador Eléctrico Nacional (the national grid operator). Most were for customers, and some were internal tools.",
        ].join("\n\n"),
      },
      {
        label: "How I work",
        content:
          "I sketch early, test often and pay special attention to the cases that break a nice design. I like working closely with product and engineering, and I'm always happy to change an idea when we learn something new.",
      },
      {
        label: "Now",
        content:
          "I'm building Hold, an Apple Watch breathing app, in SwiftUI with Claude Code.",
      },
      {
        label: "Tools",
        content: "Figma, Amplitude, Claude, Cursor, Figma Make, Lovable, HTML, CSS",
      },
      {
        label: "Languages",
        content: "Spanish (native), English (fluent)",
      },
    ],
    blockTitle: {
      Problem: "Problem",
      Approach: "Approach",
      Impact: "Impact",
    },
  },
  es: {
    navWork: "Trabajo",
    navAbout: "Sobre mí",
    footerLinkedIn: "LinkedIn",
    footerCopyright: "© 2026",
    workDocTitle: "Trabajo | Natwork — Nati Medina",
    aboutDocTitle: "Sobre mí | Natwork — Nati Medina",
    projectDocTitleSuffix: "| Nati Medina",
    projectNotFound: "Este proyecto no existe.",
    projectNotFoundTitle: "Proyecto | Nati Medina",
    metaDate: "Fecha",
    metaRole: "Rol",
    heroIntroVisuallyHidden: "Introducción",
    heroTextLead: "Soy Nati, diseñadora de producto y gráfica",
    heroLine: "con base en Chile",
    heroTextTail: "; trabajo diseño de interfaces y experiencia de usuario.",
    heroHint: "¡Desplázate para ver mi trabajo!",
    workHeading: "Trabajo",
    workDates: "2019 — 2026",
    openProjectAria: "abrir proyecto",
    placeholderVisual: "Visual del proyecto",
    aboutHeading: "Sobre mí",
    langAria: "Idioma",
    langMenuLabel: "Elegir idioma",
    addImagePlaceholder: "Añadir imagen",
    seeMoreWork: "Ver más de mi trabajo",
    unlockPasswordPlaceholder: "Contraseña",
    unlockSubmit: "Desbloquear",
    unlockError: "Contraseña incorrecta",
    aboutSections: [
      {
        label: "Perfil",
        content:
          "Soy diseñadora de producto y vivo en Chile. Desde 2019 diseño experiencias móviles de compra y promociones, incluido mi trabajo para Uber Eats y Cornershop. Me gusta hacer que lo complejo se sienta simple.",
      },
      {
        label: "Experiencia",
        content: [
          "En Uber Eats trabajé en cómo las personas exploran menús, eligen cantidades y usan ofertas, incluida la lógica de las ofertas en varios productos. En Cornershop lideré el diseño de su primer sistema de promociones en iOS y Android.",
          "También he trabajado en proyectos para Itaú, Caja Los Andes, SERNAC y el Coordinador Eléctrico Nacional. La mayoría eran para clientes finales y algunos eran herramientas internas.",
        ].join("\n\n"),
      },
      {
        label: "Cómo trabajo",
        content:
          "Hago bocetos desde el principio, pruebo seguido y pongo especial atención en los casos que rompen un buen diseño. Me gusta trabajar de cerca con producto e ingeniería, y cambio una idea con gusto cuando aprendemos algo nuevo.",
      },
      {
        label: "Ahora",
        content:
          "Estoy creando Hold, una app de respiración para Apple Watch, en SwiftUI con Claude Code.",
      },
      {
        label: "Herramientas",
        content: "Figma, Amplitude, Claude, Cursor, Figma Make, Lovable, HTML, CSS",
      },
      {
        label: "Idiomas",
        content: "Español (nativo), inglés (fluido)",
      },
    ],
    blockTitle: {
      Problem: "Problema",
      Approach: "Enfoque",
      Impact: "Impacto",
    },
  },
};
