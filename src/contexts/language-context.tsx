"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "en" | "es";

const translations = {
  en: {
    header: {
      menu: "Menu",
      close: "Close",
    },
    nav: {
      home: "Home",
      stack: "Tech Stack",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I am",
      tagline:
        "I build scalable full-stack applications with clean architecture and modern technologies.",
      availability: "Available for freelance and product collaborations",
      cta: "Let's build something",
      ctaTooltip: "Tell me what you're building and let's make it unforgettable.",
    },
    skills: {
      title: "Tech Stack",
      desc: "Hover a technology on the keyboard to see where I have actually used it.",
      match: "Technology Match",
      hoverKey: "Hover a key",
      emptyDesc:
        "Move over the keyboard to inspect a technology. On the left, I will show where that stack has already shipped real work.",
      usedIn: "Used in",
      how: "How I use it",
      detected:
        "This technology is already detected in the scene. I can complete its profile with richer project mapping in the next pass.",
      navigator:
        "The keyboard is now the navigator: hover a tech and this panel will reveal the projects tied to it.",
    },
    experience: {
      title: "Experience",
      desc: "A timeline of how my developer path has evolved.",
    },
    projects: {
      title: "Projects",
      repository: "Repository",
      viewRepository: "View repository",
    },
    contact: {
      sectionTitleA: "LET'S WORK",
      sectionTitleB: "TOGETHER",
      formTitle: "Contact Form",
      descriptionPrefix: "Please contact me directly at",
      descriptionSuffix: "or drop your info here.",
      fullName: "Full name",
      fullNamePlaceholder: "Your Name",
      email: "Email Address",
      emailPlaceholder: "you@example.com",
      message: "Your Message",
      messagePlaceholder: "Tell me about your project,",
      privacy: "I'll never share your data with anyone else. Pinky promise!",
      send: "Send Message",
      wait: "Please wait",
      thanksTitle: "Thank you!",
      thanksDescription: "I'll get back to you as soon as possible.",
      errorTitle: "Error",
      errorDescription: "Something went wrong! Please try again.",
      validation: {
        fullName: "Full name must be at least 2 characters",
        email: "Please enter a valid email address",
        message: "Message must be at least 10 characters",
      },
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  es: {
    header: {
      menu: "Menú",
      close: "Cerrar",
    },
    nav: {
      home: "Inicio",
      stack: "Stack",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    hero: {
      greeting: "Hola, soy",
      tagline:
        "Construyo aplicaciones full-stack escalables con arquitectura limpia y tecnologías modernas.",
      availability: "Disponible para colaboraciones freelance y de producto",
      cta: "Construyamos algo",
      ctaTooltip: "Cuéntame qué estás construyendo y hagámoslo inolvidable.",
    },
    skills: {
      title: "Stack Tecnológico",
      desc: "Pasa sobre una tecnología del teclado para ver dónde la he usado realmente.",
      match: "Coincidencia Tecnológica",
      hoverKey: "Pasa sobre una tecla",
      emptyDesc:
        "Pasa sobre el teclado para inspeccionar una tecnología. A la izquierda te mostraré dónde ese stack ya se usó en proyectos reales.",
      usedIn: "Usado en",
      how: "Cómo lo uso",
      detected:
        "Esta tecnología ya fue detectada en la escena. Puedo completar su perfil con un mapeo de proyectos más detallado en la siguiente iteración.",
      navigator:
        "El teclado es el navegador: pasa sobre una tecnología y este panel mostrará los proyectos relacionados.",
    },
    experience: {
      title: "Experiencia",
      desc: "Una línea de tiempo de cómo ha evolucionado mi camino como desarrollador.",
    },
    projects: {
      title: "Proyectos",
      repository: "Repositorio",
      viewRepository: "Ver repositorio",
    },
    contact: {
      sectionTitleA: "TRABAJEMOS",
      sectionTitleB: "JUNTOS",
      formTitle: "Formulario de Contacto",
      descriptionPrefix: "Contáctame directamente en",
      descriptionSuffix: "o déjame tus datos aquí.",
      fullName: "Nombre completo",
      fullNamePlaceholder: "Tu Nombre",
      email: "Correo electrónico",
      emailPlaceholder: "tu@ejemplo.com",
      message: "Tu mensaje",
      messagePlaceholder: "Cuéntame sobre tu proyecto,",
      privacy: "Nunca compartiré tus datos con nadie más. Lo prometo.",
      send: "Enviar mensaje",
      wait: "Por favor espera",
      thanksTitle: "¡Gracias!",
      thanksDescription: "Te responderé lo antes posible.",
      errorTitle: "Error",
      errorDescription: "Algo salió mal. Inténtalo de nuevo.",
      validation: {
        fullName: "El nombre debe tener al menos 2 caracteres",
        email: "Por favor ingresa un correo válido",
        message: "El mensaje debe tener al menos 10 caracteres",
      },
    },
    footer: {
      rights: "Todos los derechos reservados.",
    },
  },
} as const;

type TranslationSet = (typeof translations)[Language];

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSet;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-lang");
    if (saved === "en" || saved === "es") {
      setLang(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("portfolio-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: translations[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
