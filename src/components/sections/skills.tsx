import { useTechSpotlight } from "../tech-spotlight-context";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { useLanguage } from "@/contexts/language-context";

const SkillsSection = () => {
  const { activeSkill } = useTechSpotlight();
  const { t, lang } = useLanguage();
  const usedIn = activeSkill?.usedIn ?? [];
  const usagePoints = activeSkill?.usagePoints ?? [];
  const techLabelEs: Record<string, string> = {
    JavaScript: "JavaScript",
    TypeScript: "TypeScript",
    HTML: "HTML",
    CSS: "CSS",
    React: "React",
    Vue: "Vue",
    "Next.js": "Next.js",
    NestJS: "NestJS",
    "Tailwind CSS": "Tailwind CSS",
    "Node.js": "Node.js",
    Express: "Express",
    PostgreSQL: "PostgreSQL",
    MongoDB: "MongoDB",
    Git: "Git",
    GitHub: "GitHub",
    Prettier: "Prettier",
    NPM: "NPM",
    Firebase: "Firebase",
    WordPress: "WordPress",
    Linux: "Linux",
    Docker: "Docker",
    Swagger: "Swagger",
    Postman: "Postman",
    Jest: "Jest",
    n8n: "n8n",
    NginX: "Nginx",
    AWS: "AWS",
    "Google Cloud": "Nube de Google",
    Vim: "Vim",
    Vercel: "Vercel",
    Ruby: "Ruby",
    Ubuntu: "Ubuntu",
  };
  const displayTechLabel =
    activeSkill && lang === "es"
      ? techLabelEs[activeSkill.label] ?? activeSkill.label
      : activeSkill?.label;

  return (
    <SectionWrapper
      id="skills"
      className="w-full min-h-screen pointer-events-none py-20"
    >
      <SectionHeader
        id="skills"
        title={t.skills.title}
        desc={t.skills.desc}
        className="mb-16 mt-0"
      />
      <div className="mx-auto grid min-h-[76vh] max-w-7xl gap-8 px-4 md:-translate-x-40 md:grid-cols-[minmax(0,0.82fr)_minmax(220px,0.68fr)] md:px-8 xl:-translate-x-48 xl:grid-cols-[minmax(0,0.78fr)_minmax(220px,0.72fr)]">
        <div className="flex items-start justify-start">
          <div className="pointer-events-auto w-full max-w-[620px] min-h-[74vh] rounded-[2rem] border border-white/15 bg-white/70 p-6 shadow-2xl shadow-fuchsia-950/10 backdrop-blur-xl dark:bg-white/5 md:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {activeSkill?.headline ?? t.skills.match}
                </p>
                <h3 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
                  {activeSkill ? displayTechLabel : t.skills.hoverKey}
                </h3>
              </div>
              {activeSkill && (
                <img
                  src={activeSkill.icon}
                  alt={activeSkill.label}
                  className="h-14 w-14 object-contain"
                />
              )}
            </div>

            <p className="max-w-none text-sm leading-7 text-muted-foreground md:text-base">
              {activeSkill
                ? activeSkill.shortDescription
                : t.skills.emptyDesc}
            </p>

            {activeSkill ? (
              <div className="mt-8 space-y-8">
                {usedIn.length > 0 && (
                  <div>
                    <p className="mb-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                      {t.skills.usedIn}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {usedIn.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-sm text-foreground/90"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {usagePoints.length > 0 && (
                  <div>
                    <p className="mb-4 text-xs uppercase tracking-[0.28em] text-muted-foreground">
                      {t.skills.how}
                    </p>
                    <div className="grid gap-3">
                      {usagePoints.map((point) => (
                        <div
                          key={point}
                          className="rounded-2xl border border-border/70 bg-background/40 px-4 py-3 text-sm text-foreground/90"
                        >
                          {point}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {usedIn.length === 0 &&
                  usagePoints.length === 0 &&
                  (
                    <div className="rounded-2xl border border-dashed border-border/80 bg-background/40 p-6 text-sm text-muted-foreground">
                      {t.skills.detected}
                    </div>
                  )}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-border/80 bg-background/40 p-6 text-sm text-muted-foreground">
                {t.skills.navigator}
              </div>
            )}
          </div>
        </div>

        <div />
      </div>
    </SectionWrapper>
  );
};

export default SkillsSection;
