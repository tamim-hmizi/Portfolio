export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  /** Who it was for, e.g. "Client work". */
  context: string;
  description: string;
  tech: string[];
  /** 960x600 screenshot or diagram in public/, e.g. "projects/confortex.webp". */
  image: string;
  /** Needed for diagrams; screenshots default to "<title> screenshot". */
  imageAlt?: string;
  links: ProjectLink[];
}

/** Best first: the first four get the large cards. */
export const projects: Project[] = [
  {
    title: "bmoovd Ticketing",
    context: "Client work",
    image: "projects/bmoovd-ticketing.webp",
    description: "FIFA World Cup 2026 ticket shop with online payments, signed QR tickets and camera check-in at the door.",
    tech: ["Next.js", "Prisma", "MongoDB", "Stripe", "Mollie", "PayPal"],
    links: [{ label: "bmoovd-shop.com", url: "https://bmoovd-shop.com" }],
  },
  {
    title: "bmoovd app",
    context: "Client work",
    image: "projects/bmoovd.webp",
    description: "Sports bar app for iOS and Android with table reservations and live scores.",
    tech: ["Flutter", "Firebase", "Stripe"],
    links: [
      { label: "App Store", url: "https://apps.apple.com/de/app/bmoovd/id6736364332" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.bmoovd.app" },
    ],
  },
  {
    title: "AxyCore",
    context: "Axynoxia product",
    image: "projects/axycore.svg",
    imageAlt: "AxyCore architecture: React web app and React Native mobile app, Go API, PostgreSQL with row-level security",
    description: "Multi-tenant operations platform for stock, purchasing, deliveries and invoicing, with row-level security and audit logs.",
    tech: ["Go", "PostgreSQL", "React", "React Native", "Docker"],
    links: [{ label: "axynoxia.com", url: "https://www.axynoxia.com/#axycore" }],
  },
  {
    title: "QuickOps",
    context: "Final year project, RFC",
    image: "projects/quickops.svg",
    imageAlt: "QuickOps architecture: an LLM analyses a Git repository, then deploys to a VM or AKS with Jenkins and monitoring",
    description: "DevOps platform where an LLM reads a Git repository, recommends VM or Kubernetes, and automates the deployment.",
    tech: ["React", "Express", "FastAPI", "Terraform", "Ansible", "Jenkins", "AKS"],
    links: [
      { label: "Frontend", url: "https://github.com/tamim-hmizi/QuickOps-Frontend" },
      { label: "Backend", url: "https://github.com/tamim-hmizi/QuickOps-Backend" },
      { label: "AI", url: "https://github.com/tamim-hmizi/QuickOps-AI" },
      { label: "Infrastructure", url: "https://github.com/tamim-hmizi/QuickOps-IAC" },
    ],
  },
  {
    title: "Azure Stack Hub Monitoring",
    context: "RFC",
    image: "projects/azure-stack-monitoring.svg",
    imageAlt: "Monitoring architecture: exporters read two Azure Stack Hub datacenters and feed Prometheus, dashboards and alerts",
    description: "Live monitoring of 2 datacenters at 15-second resolution, with dashboards and alerts.",
    tech: ["Python", "Prometheus", "Grafana", "Docker"],
    links: [],
  },
  {
    title: "Confortex",
    context: "Client work",
    image: "projects/confortex.webp",
    description: "Custom Shopify store for a bedding brand, with collections, cart, payments and SEO content.",
    tech: ["Shopify", "E-commerce"],
    links: [{ label: "confortex.shop", url: "https://confortex.shop" }],
  },
  {
    title: "Röhrdanz Immobilien",
    context: "Client work, preview",
    image: "projects/roehrdanz.webp",
    description: "Bilingual real estate platform with listings, search filters, enquiries and an employee portal.",
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    links: [{ label: "rimmobilien-test.de", url: "https://rimmobilien-test.de/" }],
  },
  {
    title: "Vie Sublime",
    context: "Client work",
    image: "projects/vie-sublime.webp",
    description: "Custom Shopify theme for a furniture and home decor brand with a large catalog.",
    tech: ["Shopify", "E-commerce"],
    links: [{ label: "viesublime.tn", url: "https://www.viesublime.tn" }],
  },
  {
    title: "Digiqora Media",
    context: "Client work",
    image: "projects/digiqora.webp",
    description: "Fast static site for a content agency, with click-to-load video and motion.",
    tech: ["Astro", "Tailwind CSS", "GSAP", "Cloudflare Pages"],
    links: [{ label: "digiqora-media.pages.dev", url: "https://digiqora-media.pages.dev" }],
  },
  {
    title: "Habiter Mieux",
    context: "Client work",
    image: "projects/habiter-mieux.webp",
    description: "Solar lead generation site for the French market, with a qualification form and automated emails.",
    tech: ["React", "Lead generation"],
    links: [{ label: "habiter-mieux.info", url: "https://habiter-mieux.info/" }],
  },
];
