import { Link } from "@/types";
import { Language } from "@/contexts/language-context";

const getLinks = (lang: Language): Link[] => [
  {
    title: lang === "es" ? "Inicio" : "Home",
    href: "/",
  },
  {
    title: lang === "es" ? "Stack" : "Tech Stack",
    href: "/#skills",
  },
  {
    title: lang === "es" ? "Experiencia" : "Experience",
    href: "/#experience",
  },
  {
    title: lang === "es" ? "Proyectos" : "Projects",
    href: "/#projects",
  },
  {
    title: lang === "es" ? "Contacto" : "Contact",
    href: "/#contact",
  },
];

export { getLinks };
