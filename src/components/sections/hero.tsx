import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import { useLanguage } from "@/contexts/language-context";

import SectionWrapper from "../ui/section-wrapper";

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const { t } = useLanguage();
  const handlePrimaryCtaClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;

    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const socialLinks = [
    {
      href: config.social.twitter,
      icon: <SiX size={24} />,
      label: "X",
    },
    {
      href: config.social.github,
      icon: <SiGithub size={24} />,
      label: "GitHub",
    },
    {
      href: config.social.linkedin,
      icon: <SiLinkedin size={24} />,
      label: "LinkedIn",
    },
  ].filter((link) => Boolean(link.href));

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex flex-col">
              <div>
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    {t.hero.greeting}
                    <br className="md:hidden" />
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "-ml-[6px] leading-none font-thin text-transparent text-slate-800 text-left",
                          "font-thin text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default text-edge-outline font-display "
                        )}
                      >
                        {config.hero.headline[0]}
                        {config.hero.headline[1] && (
                          <>
                            <br className="md:block hiidden" />
                            {config.hero.headline[1]}
                          </>
                        )}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      handcrafted interactions live here
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>
                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start md:mt-4 max-w-xl font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl bg-clip-text "
                    )}
                  >
                    {t.hero.tagline}
                  </p>
                </BlurIn>
                <BlurIn delay={1.35}>
                  <p className="mt-4 max-w-xl text-sm text-slate-500 dark:text-zinc-400 sm:text-base">
                    {t.hero.availability}
                  </p>
                </BlurIn>
              </div>
              <div className="mt-8 flex flex-col gap-3 w-fit">
                {config.hero.secondaryCta.href && (
                  <Link
                    href={config.hero.secondaryCta.href}
                    target="_blank"
                    className="flex-1"
                  >
                    <BoxReveal delay={2} width="100%">
                      <Button className="flex items-center gap-2 w-full">
                        <File size={24} />
                        <p>{config.hero.secondaryCta.label}</p>
                      </Button>
                    </BoxReveal>
                  </Link>
                )}
                <div className="md:self-start flex gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link
                        href={config.hero.primaryCta.href}
                        onClick={handlePrimaryCtaClick}
                      >
                        <Button className="block w-full overflow-hidden border border-violet-950/90 bg-violet-900 text-violet-50 transition-all duration-300 hover:border-violet-800 hover:bg-violet-800 hover:text-white">
                          {t.hero.cta}
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>{t.hero.ctaTooltip}</p>
                    </TooltipContent>
                  </Tooltip>
                  {socialLinks.length > 0 && (
                    <div className="flex items-center h-full gap-2">
                      {socialLinks.map((link) => (
                        <Link
                          href={link.href}
                          key={link.label}
                          target="_blank"
                          className="cursor-can-hover"
                        >
                          <Button variant={"outline"} aria-label={link.label}>
                            {link.icon}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
