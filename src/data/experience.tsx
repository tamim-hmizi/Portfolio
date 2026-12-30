export interface Experience {
  title: string;
  company: string;
  place: string;
  /** "Mon YYYY to Mon YYYY" or "Mon YYYY to Present". */
  period: string;
  href?: string;
  /** Company logo in public/. */
  logo: string;
  bullets: string[];
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    title: "Full Stack & DevOps Engineer",
    company: "Bassetti Group (TEEXMA)",
    logo: "BASSETTI-GROUP.webp",
    place: "Tunis",
    period: "Apr 2026 to Present",
    href: "https://www.bassetti-group.com/",
    current: true,
    bullets: [
      "Develop backend (.NET, Delphi, Python, SQL Server) and frontend (Angular, TypeScript) features for TEEXMA, a technical data platform.",
      "Reduced build and test times on Jenkins; automate delivery with Docker and Terraform, and monitor with Datadog.",
      "Administer AI tools and integrate AI into applications.",
    ],
  },
  {
    title: "Founder",
    company: "Axynoxia",
    logo: "axynoxia-logo.png",
    place: "Self-employed",
    period: "Jan 2026 to Present",
    href: "https://www.axynoxia.com",
    current: true,
    bullets: [
      "Delivered 8 client projects, leading the engineering team, marketing, sales and client relations.",
      "Shipped a FIFA World Cup 2026 ticketing shop and a Flutter app on the App Store and Google Play.",
      "Build AxyCore, a multi-tenant platform in Go, PostgreSQL, React and React Native.",
    ],
  },
  {
    title: "Infrastructure Consultant",
    company: "RFC (Microsoft Gold CSP Partner)",
    logo: "rfclogo.png",
    place: "Ariana",
    period: "Oct 2025 to Apr 2026",
    bullets: [
      "Built live monitoring of 2 Azure Stack Hub datacenters with Python, Prometheus and Grafana.",
      "Engineered hybrid cloud on Azure and Azure Stack Hub, with Fortinet SD-WAN, Cisco and Commvault backups.",
      "Administered Microsoft 365, Exchange and Active Directory, and contributed to presales.",
    ],
  },
  {
    title: "DevOps Platform Engineer (Final Year Project)",
    company: "RFC",
    logo: "rfclogo.png",
    place: "Ariana",
    period: "Feb 2025 to Aug 2025",
    bullets: [
      "Built QuickOps, where an LLM analyzes a Git repository and recommends VM or Kubernetes, then Terraform, Ansible and Jenkins deploy it.",
    ],
  },
  {
    title: "Cloud & Full Stack Engineer Intern",
    company: "RFC",
    logo: "rfclogo.png",
    place: "Ariana",
    period: "Jul 2024 to Aug 2024",
    bullets: ["Built an intern management application and deployed it on AWS EKS with Jenkins, Terraform and GitHub Actions."],
  },
];
