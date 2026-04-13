"use client";

import { useState } from "react";
import { motion } from "motion/react";

import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/language-context";

const EXPERIENCES = [
  {
    id: "riwi",
    order: "01",
    period: "Current stage",
    company: "Riwi",
    role: "Full Stack Developer @ Riwi",
    ascii: String.raw`
██████╗ ██╗██╗    ██╗██╗
██╔══██╗██║██║    ██║██║
██████╔╝██║██║ █╗ ██║██║
██╔══██╗██║██║███╗██║██║
██║  ██║██║╚███╔███╔╝██║
╚═╝  ╚═╝╚═╝ ╚══╝╚══╝ ╚═╝
`,
    summary:
      "A backend-focused stage where modular APIs, auth flows, and production thinking became part of my day-to-day work.",
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Next.js"],
    highlights: [
      "Built scalable APIs with modular architecture",
      "Implemented JWT authentication",
      "Documented APIs using Swagger",
    ],
    status: "learning -> growing -> production-ready",
  },
  {
    id: "3up",
    order: "02",
    period: "Early stage",
    company: "3-UP",
    role: "Frontend Developer (Early stage)",
    ascii: String.raw`
██████╗       ██╗   ██╗██████╗ 
╚════██╗      ██║   ██║██╔══██╗
 █████╔╝█████╗██║   ██║██████╔╝
 ╚═══██╗╚════╝██║   ██║██╔═══╝ 
██████╔╝      ╚██████╔╝██║     
╚═════╝        ╚═════╝ ╚═╝     
`,
    summary:
      "The stage where I learned to build interfaces from scratch and connect them to real backend flows.",
    stack: ["JavaScript", "HTML", "CSS"],
    highlights: [
      "Built responsive UI from scratch",
      "Connected frontend with APIs",
      "Learned core web fundamentals",
    ],
    status: "starting -> building -> understanding the web",
  },
] as const;

const ExperienceSection = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<(typeof EXPERIENCES)[number]["id"]>(
    EXPERIENCES[0].id
  );

  const activeExperience =
    EXPERIENCES.find((item) => item.id === activeId) ?? EXPERIENCES[0];

  return (
    <SectionWrapper
      id="experience"
      className="z-10 flex min-h-[120vh] flex-col items-center justify-center py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <SectionHeader
          id="experience"
          title={t.experience.title}
          desc={t.experience.desc}
          className="mb-12 mt-0 md:mb-20"
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(250px,0.78fr)_minmax(0,1.12fr)]">
          <div className="space-y-5">
            {EXPERIENCES.map((experience) => {
              const isActive = experience.id === activeExperience.id;

              return (
                <button
                  key={experience.id}
                  type="button"
                  onMouseEnter={() => setActiveId(experience.id)}
                  onFocus={() => setActiveId(experience.id)}
                  onClick={() => setActiveId(experience.id)}
                  className={cn(
                    "group w-full rounded-[1.5rem] border px-5 py-4 text-left transition-all",
                    isActive
                      ? "border-primary/35 bg-white/70 shadow-xl shadow-primary/10 dark:bg-white/5"
                      : "border-border/80 bg-background/35 hover:border-primary/20 hover:bg-background/55"
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs uppercase tracking-[0.28em] text-muted-foreground">
                      {experience.order}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {experience.period}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-foreground md:text-2xl">
                    {experience.company}
                  </h3>
                  <p className="mt-2 text-sm leading-5 text-muted-foreground">
                    {experience.summary}
                  </p>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeExperience.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden rounded-[1.75rem] border border-[#2a3028] bg-[#070907] shadow-2xl shadow-black/40"
          >
            <div className="border-b border-[#1d231b] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6f7a6a] md:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span>sys.name : andres_os v1.0.0</span>
                <span>terminal : tty0</span>
              </div>
            </div>

            <div className="border-b border-[#131813] px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#58715e] md:px-6">
              <div className="grid gap-1 md:grid-cols-2">
                <span>sys.auth : guest_access_granted</span>
                <span className="md:text-right">status : 200</span>
                <span>sys.node : {activeExperience.company.toLowerCase()}</span>
                <span className="md:text-right">active : {activeExperience.order}</span>
              </div>
            </div>

            <div className="space-y-4 px-5 py-5 font-mono text-[13px] leading-6 text-[#dbe4d7] md:px-6 md:py-6 md:text-sm md:leading-6">
              <pre className="overflow-x-auto whitespace-pre text-[8px] leading-3 text-[#9fe870] md:text-[10px] md:leading-4">
                {activeExperience.ascii}
              </pre>

              <div className="text-[#3ddc84]">$ whoami</div>
              <div>{activeExperience.role}</div>

              <div className="text-[#3ddc84]">$ stack</div>
              <div className="space-y-1">
                {activeExperience.stack.map((item) => (
                  <div key={item}>- {item}</div>
                ))}
              </div>

              <div className="text-[#3ddc84]">$ highlights</div>
              <div className="space-y-1">
                {activeExperience.highlights.map((item) => (
                  <div key={item}>- {item}</div>
                ))}
              </div>

              <div className="text-[#3ddc84]">$ status</div>
              <div className="text-[#d7c3ff]">{activeExperience.status}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;
