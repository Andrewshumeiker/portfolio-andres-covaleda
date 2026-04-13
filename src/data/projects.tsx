import SlideShow from "@/components/slide-show";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiNestjs,
  SiPostgresql,
  SiSwagger,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";

const BASE_PATH = "/assets/projects-screenshots";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const PROJECT_SKILLS = {
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  react: {
    title: "React.js",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  spline: {
    title: "Spline",
    bg: "black",
    fg: "white",
    icon: <SiThreedotjs />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <SiJavascript />,
  },
  html: {
    title: "HTML",
    bg: "black",
    fg: "white",
    icon: <SiHtml5 />,
  },
  css: {
    title: "CSS",
    bg: "black",
    fg: "white",
    icon: <SiCss3 />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  nest: {
    title: "NestJS",
    bg: "black",
    fg: "white",
    icon: <SiNestjs />,
  },
  swagger: {
    title: "Swagger",
    bg: "black",
    fg: "white",
    icon: <SiSwagger />,
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "sol-bounties",
    category: "Solana platform",
    title: "SOL BOUNTIES",
    src: "/assets/projects-screenshots/custom/sol-bounties.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
      ],
      backend: [
        PROJECT_SKILLS.nest,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.swagger,
      ],
    },
    github: "https://github.com/Andrewshumeiker/sol-bounties-backend",
    live: "#",
    content: (
      <div>
        <TypographyP className="font-mono">
          Built with Next.js and Tailwind CSS, Sol Bounties delivers a modern
          and interactive experience for users exploring and solving bounties on
          the Solana ecosystem.
        </TypographyP>
        <p className="font-mono mb-2 mt-4">
          As soon as you land, you can connect your wallet, browse available
          bounties, and submit solutions seamlessly. The interface is designed
          to feel fast, clean, and intuitive, with a strong focus on usability
          and real-time interaction.
        </p>
        <SlideShow
          images={[
            `/assets/projects-screenshots/custom/sol-bounties.png`,
          ]}
        />
        <TypographyH3 className="my-4 mt-8">Frontend</TypographyH3>
        <ul className="ml-6 list-disc">
          <li className="font-mono">Wallet authentication with Phantom</li>
          <li className="font-mono">Dynamic bounty listing and filtering</li>
          <li className="font-mono">Real-time interaction with backend APIs</li>
          <li className="font-mono">
            Responsive UI with modern glassmorphism design
          </li>
        </ul>
        <TypographyH3 className="my-4 mt-8">Backend</TypographyH3>
        <p className="font-mono mb-2">
          Powered by NestJS and TypeScript, the backend handles core business
          logic, authentication, and data flow between users and the platform.
          It simulates blockchain interactions while maintaining a scalable and
          modular architecture.
        </p>
        <ul className="ml-6 list-disc">
          <li className="font-mono">JWT + wallet signature authentication</li>
          <li className="font-mono">
            Modular architecture with controllers and services
          </li>
          <li className="font-mono">
            Bounty management system for create, solve, and reward
          </li>
          <li className="font-mono">API documentation with Swagger</li>
        </ul>
        <TypographyH3 className="my-4 mt-8">What Makes It Special</TypographyH3>
        <p className="font-mono mb-2">
          Sol Bounties is more than a project. It showcases my ability to
          integrate modern frontend frameworks with a structured backend while
          working with blockchain concepts.
        </p>
      </div>
    ),
  },
  {
    id: "3-up-platform",
    category: "Foundational full-stack app",
    title: "3-UP PLATFORM",
    src: "/assets/projects-screenshots/custom/3-up-final.png",
    screenshots: ["1.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
      ],
      backend: [
        PROJECT_SKILLS.node,
        PROJECT_SKILLS.express,
        PROJECT_SKILLS.postgres,
      ],
    },
    github: "https://github.com/Andrewshumeiker/3-up-frontend",
    live: "#",
    content: (
      <div>
        <TypographyP className="font-mono">
          Built with JavaScript, HTML, and CSS, this project focuses on
          delivering a simple yet functional user experience.
        </TypographyP>
        <p className="font-mono mb-2 mt-4">
          The goal was to create a lightweight interface that allows users to
          interact with core features without unnecessary complexity.
        </p>
        <SlideShow images={["/assets/projects-screenshots/custom/3-up-final.png"]} />
        <TypographyH3 className="my-4 mt-8">Frontend</TypographyH3>
        <ul className="ml-6 list-disc">
          <li className="font-mono">Clean and minimal UI</li>
          <li className="font-mono">Basic state handling</li>
          <li className="font-mono">Responsive layout</li>
          <li className="font-mono">
            Direct interaction with backend endpoints
          </li>
        </ul>
        <TypographyH3 className="my-4 mt-8">Backend</TypographyH3>
        <p className="font-mono mb-2">
          This project explores backend fundamentals using Node.js, focusing on
          API creation and database interaction.
        </p>
        <ul className="ml-6 list-disc">
          <li className="font-mono">REST API structure</li>
          <li className="font-mono">Data handling and persistence</li>
          <li className="font-mono">Basic authentication and validation</li>
          <li className="font-mono">
            Early experimentation with backend architecture
          </li>
        </ul>
        <TypographyH3 className="my-4 mt-8">What Makes It Special</TypographyH3>
        <p className="font-mono mb-2">
          3-UP represents the foundation of my journey as a developer. It
          highlights my transition from simple frontend logic to building
          full-stack applications.
        </p>
      </div>
    ),
  },
  {
    id: "portfolio-andres",
    category: "Interactive portfolio",
    title: "PORTFOLIO (THIS SITE)",
    src: "/assets/projects-screenshots/custom/portfolio.png",
    screenshots: ["1.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.spline,
      ],
      backend: [],
    },
    github: "https://github.com/Andrewshumeiker/portfolio-andres-covaleda",
    live: "#",
    content: (
      <div>
        <TypographyP className="font-mono">
          Built with Next.js and enhanced with a custom 3D experience using
          Spline, this portfolio is designed to showcase my work in an
          interactive and visually engaging way.
        </TypographyP>
        <p className="font-mono mb-2 mt-8">
          Instead of a traditional layout, the keyboard interface allows users
          to explore technologies and projects dynamically.
        </p>
        <SlideShow
          images={[
            "/assets/projects-screenshots/custom/portfolio.png",
          ]}
        />
        <TypographyH3 className="my-4 mt-8">Frontend</TypographyH3>
        <ul className="ml-6 list-disc">
          <li className="font-mono">Interactive 3D keyboard with Spline</li>
          <li className="font-mono">Hover-based information system</li>
          <li className="font-mono">Smooth animations and transitions</li>
          <li className="font-mono">Fully responsive design</li>
        </ul>
        <TypographyH3 className="my-4 mt-8">Backend</TypographyH3>
        <p className="font-mono mb-2">
          Backend usage is minimal for now, focused mainly on content delivery
          and future scalability.
        </p>
        <ul className="ml-6 list-disc">
          <li className="font-mono">Structured project data</li>
          <li className="font-mono">Ready for API integration</li>
          <li className="font-mono">
            Scalable architecture for future features
          </li>
        </ul>
        <TypographyH3 className="my-4 mt-8">What Makes It Special</TypographyH3>
        <p className="font-mono mb-2 my-8">
          This portfolio is designed to stand out. It combines design,
          interactivity, and storytelling to present my experience in a unique
          way, turning a simple portfolio into an immersive experience.
        </p>
      </div>
    ),
  },
];

export default projects;
