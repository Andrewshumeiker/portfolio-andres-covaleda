"use client";
import React, { Suspense, useEffect, useRef, useState } from "react";
import { Application, SplineEvent } from "@splinetool/runtime";
const Spline = React.lazy(() => import("@splinetool/react-spline"));
import { Skill, SkillNames, SKILLS } from "@/data/constants";
import { usePreloader } from "./preloader";
import { useRouter } from "next/navigation";
import { useSounds } from "./realtime/hooks/use-sounds";
import { config } from "@/data/config";
import { useTechSpotlight } from "./tech-spotlight-context";

type Section = "hero" | "skills" | "experience" | "projects" | "contact";

class SplineErrorBoundary extends React.Component<
  {
    children: React.ReactNode;
    fallback: React.ReactNode;
    onError?: () => void;
  },
  { hasError: boolean }
> {
  constructor(props: {
    children: React.ReactNode;
    fallback: React.ReactNode;
    onError?: () => void;
  }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

const NON_TECH_OBJECT_NAMES = new Set([
  "body",
  "platform",
  "keyboard",
  "keycap",
  "keycap-desktop",
  "keycap-mobile",
]);

const skillNameAliases: Record<string, SkillNames> = {
  javascript: SkillNames.JS,
  js: SkillNames.JS,
  typescript: SkillNames.TS,
  ts: SkillNames.TS,
  react: SkillNames.REACT,
  reactjs: SkillNames.REACT,
  next: SkillNames.NEXTJS,
  nextjs: SkillNames.NEXTJS,
  nest: SkillNames.NESTJS,
  nestjs: SkillNames.NESTJS,
  node: SkillNames.NODEJS,
  nodejs: SkillNames.NODEJS,
  express: SkillNames.EXPRESS,
  postgres: SkillNames.POSTGRES,
  postgresql: SkillNames.POSTGRES,
  pg: SkillNames.POSTGRES,
  docker: SkillNames.DOCKER,
  github: SkillNames.GITHUB,
  git: SkillNames.GIT,
  prettier: SkillNames.PRETTIER,
  npm: SkillNames.NPM,
  ruby: SkillNames.RUBY,
  rails: SkillNames.RUBY,
  rubyonrails: SkillNames.RUBY,
  swagger: SkillNames.SWAGGER,
  openapi: SkillNames.SWAGGER,
  postman: SkillNames.POSTMAN,
  jest: SkillNames.JEST,
  n8n: SkillNames.N8N,
  vercel: SkillNames.VERCEL,
  tailwind: SkillNames.TAILWIND,
  tailwindcss: SkillNames.TAILWIND,
  mongo: SkillNames.MONGODB,
  mongodb: SkillNames.MONGODB,
  firebase: SkillNames.FIREBASE,
  linux: SkillNames.LINUX,
  ubuntu: SkillNames.UBUNTU,
  nginx: SkillNames.NGINX,
  aws: SkillNames.AWS,
  gcp: SkillNames.GCP,
  googlecloud: SkillNames.GCP,
  vue: SkillNames.VUE,
  vuejs: SkillNames.VUE,
  html: SkillNames.HTML,
  css: SkillNames.CSS,
  wordpress: SkillNames.WORDPRESS,
  vim: SkillNames.VIM,
};

const normalizeObjectName = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const toTitleCase = (value: string) =>
  value
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const createFallbackSkill = (rawName: string): Skill => {
  const label = toTitleCase(rawName);
  const initials = (label.match(/[A-Z0-9]/g) ?? [rawName.charAt(0).toUpperCase()])
    .join("")
    .slice(0, 3);
  const icon = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
      <rect width="96" height="96" rx="24" fill="#6d28d9"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="28" font-weight="700">${initials}</text>
    </svg>`
  )}`;

  return {
    id: -Math.max(rawName.length, 1),
    name: rawName,
    label,
    shortDescription:
      "Technology detected in the keyboard scene. I can map projects and richer metadata to it as we keep refining the portfolio.",
    color: "#8b5cf6",
    icon,
  };
};

const resolveSkillFromObjectName = (rawName: string) => {
  const directMatch = SKILLS[rawName as SkillNames];
  if (directMatch) return directMatch;

  const normalizedName = normalizeObjectName(rawName);
  const aliasMatch = skillNameAliases[normalizedName];
  if (aliasMatch) return SKILLS[aliasMatch];

  const namedSkill = Object.values(SKILLS).find((skill) => {
    const normalizedSkillName = normalizeObjectName(skill.name);
    const normalizedLabel = normalizeObjectName(skill.label);
    return (
      normalizedName === normalizedSkillName ||
      normalizedName === normalizedLabel ||
      normalizedName.includes(normalizedSkillName) ||
      normalizedSkillName.includes(normalizedName)
    );
  });

  return namedSkill ?? createFallbackSkill(rawName);
};

const AnimatedBackground = () => {
  const { bypassLoading } = usePreloader();
  const splineContainer = useRef<HTMLDivElement>(null);
  const [splineApp, setSplineApp] = useState<Application>();
  const selectedSkillRef = useRef<Skill | null>(null);
  const hoveredObjectRef = useRef<string | null>(null);

  const { playPressSound, playReleaseSound } = useSounds();
  const { setActiveSkill } = useTechSpotlight();

  const [activeSection, setActiveSection] = useState<Section>("hero");
  const [hasSplineError, setHasSplineError] = useState(false);
  const shouldRenderSpline = config.spline.sceneUrl.length > 0;
  const router = useRouter();

  // --- Event Handlers ---

  const handleMouseHover = (e: SplineEvent) => {
    if (!splineApp || selectedSkillRef.current?.name === e.target.name) return;

    if (NON_TECH_OBJECT_NAMES.has(e.target.name)) {
      hoveredObjectRef.current = null;
      if (selectedSkillRef.current) playReleaseSound();
      setActiveSkill(null);
      selectedSkillRef.current = null;
    } else {
      if (hoveredObjectRef.current !== e.target.name) {
        playPressSound();
        hoveredObjectRef.current = e.target.name;
      }
      if (!selectedSkillRef.current || selectedSkillRef.current.name !== e.target.name) {
        const skill = resolveSkillFromObjectName(e.target.name);
        if (selectedSkillRef.current) playReleaseSound();
        setActiveSkill(skill);
        selectedSkillRef.current = skill;
      }
    }
  };

  const handleSplineInteractions = () => {
    if (!splineApp) return;

    const isInputFocused = () => {
      const activeElement = document.activeElement;
      return (
        activeElement &&
        (activeElement.tagName === "INPUT" ||
          activeElement.tagName === "TEXTAREA" ||
          (activeElement as HTMLElement).isContentEditable)
      );
    };

    splineApp.addEventListener("keyUp", () => {
      if (!splineApp || isInputFocused()) return;
      playReleaseSound();
      setActiveSkill(null);
    });
    splineApp.addEventListener("keyDown", (e) => {
      if (!splineApp || isInputFocused()) return;
      if (NON_TECH_OBJECT_NAMES.has(e.target.name)) return;

      const skill = resolveSkillFromObjectName(e.target.name);
      playPressSound();
      setActiveSkill(skill);
      selectedSkillRef.current = skill;
    });
    splineApp.addEventListener("mouseHover", handleMouseHover);
  };

  // --- Effects ---

  // Initialize GSAP and Spline interactions
  useEffect(() => {
    if (!splineApp) return;
    handleSplineInteractions();
  }, [splineApp]);

  useEffect(() => {
    const hash = activeSection === "hero" ? "#" : `#${activeSection}`;
    router.push("/" + hash, { scroll: false });
  }, [activeSection, router]);

  useEffect(() => {
    const sections: Section[] = [
      "hero",
      "skills",
      "experience",
      "projects",
      "contact",
    ];

    let frameId = 0;

    const updateSectionByViewport = () => {
      frameId = 0;
      const viewportAnchor = window.innerHeight * 0.42;

      let closestSection: Section = "hero";
      let closestDistance = Number.POSITIVE_INFINITY;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const containsAnchor = rect.top <= viewportAnchor && rect.bottom >= viewportAnchor;
        const distance = containsAnchor ? 0 : Math.abs(rect.top - viewportAnchor);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestSection = section;
        }
      });

      setActiveSection((current) =>
        current === closestSection ? current : closestSection
      );
    };

    const requestSectionUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateSectionByViewport);
    };

    updateSectionByViewport();
    window.addEventListener("scroll", requestSectionUpdate, { passive: true });
    window.addEventListener("resize", requestSectionUpdate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", requestSectionUpdate);
      window.removeEventListener("resize", requestSectionUpdate);
    };
  }, []);

  const fallbackBackground = (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(109,40,217,0.14),_transparent_24%),linear-gradient(180deg,_rgba(10,10,14,1),_rgba(14,14,20,1))]">
      <div className="absolute inset-x-0 top-[-12rem] h-[28rem] bg-violet-500/6 blur-3xl" />
      <div className="absolute right-[-6rem] top-[24vh] h-64 w-64 rounded-full bg-indigo-500/6 blur-3xl" />
      <div className="absolute left-[-4rem] bottom-[8vh] h-72 w-72 rounded-full bg-fuchsia-500/5 blur-3xl" />
    </div>
  );

  const splineIsVisible = !["experience", "projects", "contact"].includes(
    activeSection
  );
  const splineTransform =
    activeSection === "hero"
      ? "translate3d(-4vw, -4.5vh, 0) scale(0.94)"
      : activeSection === "skills"
        ? "translate3d(-2.55vw, -3.4vh, 0) scale(0.9)"
        : "translate3d(-3.5vw, -3.5vh, 0) scale(0.88)";

  return (
    <SplineErrorBoundary
      onError={() => {
        setHasSplineError(true);
        bypassLoading();
      }}
      fallback={fallbackBackground}
    >
      <Suspense fallback={fallbackBackground}>
        {!hasSplineError && shouldRenderSpline ? (
          <div
            className="fixed inset-0 overflow-visible transition-opacity duration-700"
            style={{
              opacity: splineIsVisible ? 1 : 0,
              pointerEvents: splineIsVisible ? "auto" : "none",
            }}
          >
            <div
              className="absolute right-[2vw] top-[-15vh] h-[122vh] w-[94vw] max-w-[1640px] overflow-visible transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform md:right-[1vw] md:w-[90vw] xl:right-[3vw] xl:w-[78vw]"
              style={{
                transform: splineTransform,
                transformOrigin: "right center",
              }}
            >
              <Spline
                className="relative h-full w-full overflow-visible"
                style={{ overflow: "visible", clipPath: "inset(0 0 0 0)" }}
                ref={splineContainer}
                onLoad={(app: Application) => {
                  setSplineApp(app);
                  bypassLoading();
                }}
                scene={config.spline.sceneUrl}
              />
            </div>
          </div>
        ) : (
          fallbackBackground
        )}
      </Suspense>
    </SplineErrorBoundary>
  );
};

export default AnimatedBackground;
