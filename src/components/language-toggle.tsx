"use client";

import { useLanguage } from "@/contexts/language-context";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { flushSync } from "react-dom";

const LanguageToggle = ({ className }: { className?: string }) => {
  const { lang, setLang } = useLanguage();

  const switchLanguage = async (
    nextLang: "en" | "es",
    event?: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (nextLang === lang) return;

    // @ts-ignore
    if (!document.startViewTransition || !event) {
      setLang(nextLang);
      return;
    }

    // @ts-ignore
    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setLang(nextLang);
      });
    });

    await transition.ready;

    document.documentElement.animate(
      {
        clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
      },
      {
        duration: 450,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-border/70 bg-background/50 p-0.5",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      <Button
        size="sm"
        variant={lang === "es" ? "default" : "ghost"}
        className="h-7 rounded-full px-3 text-xs"
        onClick={(event) => switchLanguage("es", event)}
      >
        ES
      </Button>
      <Button
        size="sm"
        variant={lang === "en" ? "default" : "ghost"}
        className="h-7 rounded-full px-3 text-xs"
        onClick={(event) => switchLanguage("en", event)}
      >
        EN
      </Button>
    </div>
  );
};

export default LanguageToggle;
