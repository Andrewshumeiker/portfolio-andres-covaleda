export enum SkillNames {
  JS = "js",
  TS = "ts",
  HTML = "html",
  CSS = "css",
  REACT = "react",
  VUE = "vue",
  NEXTJS = "nextjs",
  NESTJS = "nestjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  EXPRESS = "express",
  POSTGRES = "postgres",
  MONGODB = "mongodb",
  GIT = "git",
  GITHUB = "github",
  PRETTIER = "prettier",
  NPM = "npm",
  FIREBASE = "firebase",
  WORDPRESS = "wordpress",
  LINUX = "linux",
  DOCKER = "docker",
  SWAGGER = "swagger",
  POSTMAN = "postman",
  JEST = "jest",
  N8N = "n8n",
  NGINX = "nginx",
  AWS = "aws",
  GCP = "gcp",
  VIM = "vim",
  VERCEL = "vercel",
  RUBY = "ruby",
  UBUNTU = "ubuntu",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  headline?: string;
  shortDescription: string;
  usedIn?: string[];
  usagePoints?: string[];
  color: string;
  icon: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1,
    name: "js",
    label: "JavaScript",
    headline: "Foundation in earlier projects",
    shortDescription:
      "The base I used to build earlier frontend projects and first API integrations before moving heavily into TypeScript.",
    usedIn: [
      "3-up-frontend",
      "pd-sql-project",
      "Database_conection",
      "clone_pi_conection",
    ],
    usagePoints: [
      "DOM manipulation",
      "Basic frontend logic",
      "API connections and early experimentation",
    ],
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    headline: "Current core technology",
    shortDescription:
      "The type layer I rely on most today to keep APIs, DTOs, and business logic much more stable.",
    usedIn: [
      "sol-bounties-backend",
      "ticket-management-system",
      "Assessment_empleabilidad",
    ],
    usagePoints: [
      "Strong typing in backend services with NestJS",
      "DTO and API contract definition",
      "Better maintainability and scalability",
    ],
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  [SkillNames.HTML]: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription:
      "Estructura semantica y base solida para interfaces web claras y mantenibles.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  [SkillNames.CSS]: {
    id: 4,
    name: "css",
    label: "CSS",
    shortDescription:
      "La capa visual para detalles finos de layout, animacion y pulido de interfaces.",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  [SkillNames.REACT]: {
    id: 5,
    name: "react",
    label: "React",
    headline: "Modern frontend",
    shortDescription:
      "The base for building reactive interfaces, reusable components, and product flows connected to APIs.",
    usedIn: ["Sol Bounties frontend", "portfolio", "current projects"],
    usagePoints: ["Modern UI", "State handling", "API consumption"],
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  [SkillNames.VUE]: {
    id: 6,
    name: "vue",
    label: "Vue",
    shortDescription:
      "Framework ligero que tambien he usado para resolver interfaces de forma practica.",
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  },
  [SkillNames.NEXTJS]: {
    id: 7,
    name: "nextjs",
    label: "Next.js",
    headline: "Modern frontend",
    shortDescription:
      "My go-to framework for current frontends with SSR, scalable structure, and a very solid developer experience.",
    usedIn: ["Sol Bounties frontend", "current projects", "portfolio"],
    usagePoints: ["Modern UI", "State handling", "API consumption"],
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  [SkillNames.NESTJS]: {
    id: 8,
    name: "nestjs",
    label: "NestJS",
    headline: "Primary backend framework",
    shortDescription:
      "The framework I use to structure most of my recent backend APIs with a clear and scalable architecture.",
    usedIn: [
      "sol-bounties-backend",
      "ticket-management-system",
      "other recent projects",
    ],
    usagePoints: [
      "Modular architecture with controllers and services",
      "Structured REST APIs",
      "Database integration",
    ],
    color: "#e0234e",
    icon: "https://cdn.simpleicons.org/nestjs/E0234E",
  },
  [SkillNames.TAILWIND]: {
    id: 9,
    name: "tailwind",
    label: "Tailwind CSS",
    headline: "Primary visual system",
    shortDescription:
      "The visual tool I use most to iterate quickly and build clean, responsive interfaces with personality.",
    usedIn: ["portfolio", "modern frontends"],
    usagePoints: ["Fast design iteration", "Responsive UI", "Glassmorphism styling"],
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  [SkillNames.NODEJS]: {
    id: 10,
    name: "nodejs",
    label: "Node.js",
    headline: "Backend runtime",
    shortDescription:
      "The runtime layer behind the modern backend services I build alongside NestJS and the JavaScript ecosystem.",
    usedIn: [
      "sol-bounties-backend",
      "ticket-management-system",
      "other recent projects",
    ],
    usagePoints: [
      "TypeScript backend services",
      "Integration with JavaScript ecosystem libraries",
      "Support for APIs and server-side workflows",
    ],
    color: "#6cc24a",
    icon: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  },
  [SkillNames.EXPRESS]: {
    id: 11,
    name: "express",
    label: "Express",
    shortDescription:
      "Framework I used to build APIs and services in earlier Node-based projects.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  [SkillNames.POSTGRES]: {
    id: 12,
    name: "postgres",
    label: "PostgreSQL",
    headline: "Primary database",
    shortDescription:
      "My main relational database for recent backend projects where I need structure, consistency, and well-controlled queries.",
    usedIn: ["All recent backend projects"],
    usagePoints: [
      "Relational modeling",
      "Data persistence",
      "Optimized queries",
    ],
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  [SkillNames.MONGODB]: {
    id: 13,
    name: "mongodb",
    label: "MongoDB",
    shortDescription:
      "NoSQL database I have also used when the domain required more document flexibility.",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  [SkillNames.GIT]: {
    id: 14,
    name: "git",
    label: "Git",
    headline: "Version control",
    shortDescription:
      "The foundation of my daily workflow for versioning changes, organizing branches, and keeping code traceable.",
    usedIn: ["All my projects"],
    usagePoints: [
      "Versioning",
      "Code management",
      "Branch workflows and change tracking",
    ],
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  [SkillNames.GITHUB]: {
    id: 15,
    name: "github",
    label: "GitHub",
    headline: "Version control",
    shortDescription:
      "The platform where I organize repositories, publish work, and manage both public and private collaboration flows.",
    usedIn: ["All my projects"],
    usagePoints: [
      "Public and private repositories",
      "Code management",
      "Tracking and collaboration",
    ],
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  [SkillNames.PRETTIER]: {
    id: 16,
    name: "prettier",
    label: "Prettier",
    shortDescription:
      "Formatting tool to keep visual consistency across the codebase.",
    color: "#f7b93a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prettier/prettier-original.svg",
  },
  [SkillNames.NPM]: {
    id: 17,
    name: "npm",
    label: "NPM",
    shortDescription:
      "Package manager for dependencies, scripts, and core JavaScript ecosystem workflows.",
    color: "#cb3837",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  [SkillNames.FIREBASE]: {
    id: 18,
    name: "firebase",
    label: "Firebase",
    shortDescription:
      "Service I used in earlier projects for auth, data, and quick product utilities.",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  [SkillNames.WORDPRESS]: {
    id: 19,
    name: "wordpress",
    label: "WordPress",
    shortDescription:
      "CMS used in contexts where faster publishing and content management made more sense.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  },
  [SkillNames.LINUX]: {
    id: 20,
    name: "linux",
    label: "Linux",
    headline: "Primary environment",
    shortDescription:
      "My daily work environment for development, tooling, and consistency across setups.",
    usedIn: ["All my projects"],
    usagePoints: [
      "Primary development environment",
      "Compatibility with dev tools",
      "Comfortable backend and infrastructure work",
    ],
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  [SkillNames.DOCKER]: {
    id: 21,
    name: "docker",
    label: "Docker",
    headline: "Recent infrastructure",
    shortDescription:
      "I use it to isolate services and make sure development environments behave consistently for everyone.",
    usedIn: ["Recent development environments"],
    usagePoints: ["Avoid environment drift", "Reproducibility"],
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  [SkillNames.SWAGGER]: {
    id: 22,
    name: "swagger",
    label: "Swagger",
    headline: "Current documentation tool",
    shortDescription:
      "The tool I use to expose and validate endpoints quickly in APIs built with NestJS.",
    usedIn: ["All NestJS projects"],
    usagePoints: [
      "Automatic endpoint documentation",
      "Direct API testing",
    ],
    color: "#85ea2d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg",
  },
  [SkillNames.POSTMAN]: {
    id: 23,
    name: "postman",
    label: "Postman",
    headline: "Earlier tool",
    shortDescription:
      "My classic tool for testing endpoints manually before relying more on automated documentation flows.",
    usedIn: ["Older projects"],
    usagePoints: ["Manual API testing"],
    color: "#ff6c37",
    icon: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg",
  },
  [SkillNames.JEST]: {
    id: 24,
    name: "jest",
    label: "Jest",
    headline: "Testing in progress",
    shortDescription:
      "I am incorporating it to validate critical logic and strengthen confidence in backend behavior.",
    usedIn: ["Some recent projects"],
    usagePoints: [
      "Basic unit tests",
      "Logic validation",
    ],
    color: "#c21325",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg",
  },
  [SkillNames.N8N]: {
    id: 25,
    name: "n8n",
    label: "n8n",
    headline: "Automation",
    shortDescription:
      "I use it when I need to connect processes and automate flows without adding unnecessary complexity to the main app.",
    usedIn: ["ticket-management-system"],
    usagePoints: [
      "Flow automation",
      "Process integration",
    ],
    color: "#ef4f6f",
    icon: "https://n8n.io/favicon.ico",
  },
  [SkillNames.NGINX]: {
    id: 26,
    name: "nginx",
    label: "NginX",
    shortDescription:
      "Reverse proxy and infrastructure layer for exposing services in a clean and controlled way.",
    color: "#008000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
  },
  [SkillNames.AWS]: {
    id: 27,
    name: "aws",
    label: "AWS",
    shortDescription:
      "Cloud platform I know for deployment, infrastructure, and complementary services.",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aws/aws-original.svg",
  },
  [SkillNames.GCP]: {
    id: 28,
    name: "gcp",
    label: "Google Cloud",
    shortDescription:
      "Cloud services used when a project needs infrastructure or tighter integration with the Google ecosystem.",
    color: "#4285f4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
  },
  [SkillNames.VIM]: {
    id: 29,
    name: "vim",
    label: "Vim",
    shortDescription:
      "Editor that represents terminal comfort and speed for focused edits.",
    color: "#019733",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vim/vim-original.svg",
  },
  [SkillNames.VERCEL]: {
    id: 30,
    name: "vercel",
    label: "Vercel",
    shortDescription:
      "Deployment platform I use to ship frontends to production quickly and without friction.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
  [SkillNames.RUBY]: {
    id: 31,
    name: "ruby",
    label: "Ruby",
    headline: "Selective usage",
    shortDescription:
      "I have used it as complementary support in very specific parts of a system where it fit well.",
    usedIn: ["sol-bounties-main"],
    usagePoints: [
      "Complementary logic and backoffice work",
      "Integration with other parts of the system",
    ],
    color: "#cc342d",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
  },
  [SkillNames.UBUNTU]: {
    id: 32,
    name: "ubuntu",
    label: "Ubuntu",
    headline: "Primary system",
    shortDescription:
      "My base operating system for development, tooling, and a stable day-to-day workflow.",
    usedIn: ["All my projects"],
    usagePoints: [
      "Primary development environment",
      "Compatibility with dev tooling",
    ],
    color: "#e95420",
    icon: "https://cdn.simpleicons.org/ubuntu/E95420",
  },
};

export type Experience = {
  id: number;
  startDate: string;
  endDate: string;
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    startDate: "Dec 2024",
    endDate: "Present",
    title: "Full Stack Developer",
    company: "OmniNexus Sdn Bhd",
    description: [
      "Built a custom image editor from scratch, cutting $4.8k/year in SaaS costs.",
      "Architected async job queues processing 1k+ AI tasks daily with bulletproof reliability.",
      "Optimized media delivery pipeline, slashing asset load times by 40%.",
      "Shipped high-impact features end-to-end from requirements to production.",
    ],
    skills: [
      SkillNames.NEXTJS,
      SkillNames.TS,
      SkillNames.REACT,
      SkillNames.NODEJS,
      SkillNames.POSTGRES,
      SkillNames.MONGODB,
      SkillNames.DOCKER,
      SkillNames.GCP,
    ],
  },
  {
    id: 2,
    startDate: "Apr 2022",
    endDate: "Dec 2024",
    title: "Freelance Full Stack Developer",
    company: "Self-employed",
    description: [
      "Transformed chaotic Excel sheets into polished internal tools for various clients.",
      "Shipped dashboards and custom CMS platforms tailored to each client's workflow.",
      "Automated repetitive processes, improving efficiency and reducing human error.",
      "Focused on clean, maintainable code and interfaces that users actually enjoy.",
    ],
    skills: [
      SkillNames.REACT,
      SkillNames.VUE,
      SkillNames.NODEJS,
      SkillNames.EXPRESS,
      SkillNames.MONGODB,
      SkillNames.POSTGRES,
      SkillNames.TAILWIND,
      SkillNames.WORDPRESS,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Careful… you’re entering light mode ☀️. Sunglasses recommended.",
  ],
  dark: [
    "Welcome back to the dark side",
  ],
};
