export interface SkillGroup {
  title: string;
  items: string;
}

/** Same groups and wording as the CV (scripts/build-documents.py). */
export const skills: SkillGroup[] = [
  { title: "Programming languages", items: "TypeScript, JavaScript, Python, C#, Java, PHP, Go, Delphi, SQL, Bash, PowerShell" },
  { title: "Backend", items: ".NET, Spring Boot, Symfony, Laravel, Node.js, Express, NestJS, FastAPI, Django, Flask, GraphQL, REST, microservices" },
  { title: "Frontend and mobile", items: "Angular, React, Next.js, React Native, Flutter" },
  { title: "Databases", items: "PostgreSQL, Microsoft SQL Server, MySQL, Oracle, MongoDB, Redis, Firebase" },
  { title: "Cloud", items: "Azure (AKS, Azure Stack Hub), AWS (EKS, IAM, CodePipeline, CodeBuild), Google Cloud (GCP), OpenStack" },
  { title: "DevOps", items: "Docker, Kubernetes, Helm, Terraform, Ansible, Azure DevOps, CI/CD (Jenkins, GitHub Actions), GitOps, Nexus, Git" },
  { title: "Monitoring", items: "Datadog, Prometheus, Grafana" },
  { title: "Systems", items: "Linux (Ubuntu), Windows Server, Microsoft 365, Google Workspace, Exchange, Active Directory, Commvault" },
  { title: "Networking and security", items: "Cisco, Fortinet SD-WAN, Cloudflare, Caddy, Traefik, SonarQube, Trivy" },
  { title: "AI", items: "LLM integration, AI automation, Ollama, Claude, ChatGPT, Gemini, Copilot, Cursor, Antigravity" },
];
