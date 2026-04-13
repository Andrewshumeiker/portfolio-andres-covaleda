const config = {
  title: "Andres Covaleda | Full Stack Developer",
  description: {
    long:
      "Explore Andres Covaleda's interactive portfolio built with Next.js, motion design, and immersive 3D experiences. This space showcases polished interfaces, experimental web interactions, and product-focused frontend craftsmanship.",
    short:
      "Andres Covaleda builds immersive frontend experiences with motion, 3D, and sharp product thinking.",
  },
  keywords: [
    "Andres Covaleda",
    "portfolio",
    "frontend developer",
    "creative developer",
    "interactive experiences",
    "3D web",
    "Next.js",
    "React",
    "Spline",
    "GSAP",
    "web animation",
    "product design",
  ],
  author: "Andres Covaleda",
  email: "andrescovaleda07@hotmail.com",
  site: "https://portfolio-andres-covaleda.vercel.app",
  role: "Full Stack Developer",
  location: "Colombia",
  availabilityLabel: "Available for freelance and product collaborations",
  hero: {
    greeting: "Hi, I am",
    headline: ["Andres", "Covaleda"],
    tagline:
      "I build scalable full-stack applications with clean architecture and modern technologies.",
    primaryCta: {
      label: "Let's build something",
      href: "#contact",
      tooltip: "Tell me what you're building and let's make it unforgettable.",
    },
    secondaryCta: {
      label: "Resume",
      href: "",
    },
  },
  spline: {
    sceneUrl: "https://prod.spline.design/sFJ-g0OpKZu43-Hw/scene.splinecode",
  },
  githubUsername: "Andrewshumeiker",
  githubRepo: "portfolio-andres-covaleda",
  get ogImg() {
    return this.site + "/assets/seo/miniatura_port.png";
  },
  social: {
    twitter: "",
    linkedin: "",
    instagram: "",
    facebook: "",
    github: "https://github.com/Andrewshumeiker/portfolio-andres-covaleda",
  },
};

export { config };
