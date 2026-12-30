"""Build the published documents: the one-page CVs (English and French) and the social share image.

Usage: python scripts/build-documents.py [--check]
Needs Google Chrome (or set CHROME to its path). Run it on Windows: the layout uses the Calibri font.
--check builds everything in a temporary folder and leaves public/ unchanged.
"""
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

PUBLIC = Path(__file__).resolve().parent.parent / "public"

CSS = """
@page { size: A4; margin: 10mm 14mm; }
* { box-sizing: border-box; }
body { font: 10.2pt/1.31 Calibri, Arial, sans-serif; color: #1a1a1a; margin: 0; }
header { text-align: center; }
h1 { font-size: 25pt; line-height: 1.05; margin: 0; letter-spacing: .3pt; }
.headline { font-size: 12.5pt; font-weight: 700; color: #1f4e79; margin: 2pt 0 3pt; }
p { margin: 0; }
h2 { font-size: 12pt; color: #1f4e79; border-bottom: 1.2px solid #1f4e79; margin: 8pt 0 3pt; }
h3 { font-size: 10.8pt; margin: 0; }
.row { display: flex; justify-content: space-between; margin-top: 6pt; }
h2 + .row { margin-top: 0; }
.row { align-items: baseline; }
h3 .place { font-weight: 400; }
.date { font-weight: 700; white-space: nowrap; }
.place { color: #444; font-style: italic; }
ul { margin: 1.5pt 0 0; padding-left: 13pt; }
li { margin: 0 0 1.5pt; }
a { color: inherit; text-decoration: none; }
"""

CONTACT = """<p>Ariana, Tunisia | +216 54 886 068 | <a href="mailto:tamimhmizi@icloud.com">tamimhmizi@icloud.com</a></p>
<p><a href="https://www.linkedin.com/in/tamimhmizi/">linkedin.com/in/tamimhmizi</a> | <a href="https://github.com/tamim-hmizi">github.com/tamim-hmizi</a> | <a href="https://tamim-hmizi.github.io/Portfolio/">tamim-hmizi.github.io/Portfolio</a></p>"""

HEADLINE = "Software Engineer | Full Stack, Cloud &amp; DevOps"

SUMMARY = "Software engineer specialized in cloud architecture and DevOps, taking products from first line of code to production. Builds backends and frontends, automates their delivery on Azure, AWS and Kubernetes with CI/CD and infrastructure as code, and integrates AI. Founder of Axynoxia, with 8 client projects delivered."

SKILLS = [
    ("Languages", "TypeScript, JavaScript, Python, C#, Java, PHP, Go, Delphi, SQL, Bash, PowerShell"),
    ("Backend", ".NET, Spring Boot, Symfony, Laravel, Node.js, Express, NestJS, FastAPI, Django, Flask, GraphQL, REST, microservices"),
    ("Frontend and mobile", "Angular, React, Next.js, React Native, Flutter"),
    ("Databases", "PostgreSQL, Microsoft SQL Server, MySQL, Oracle, MongoDB, Redis, Firebase"),
    ("Cloud", "Azure (AKS, Azure Stack Hub), AWS (EKS, IAM, CodePipeline, CodeBuild), Google Cloud (GCP), OpenStack"),
    ("DevOps", "Docker, Kubernetes, Helm, Terraform, Ansible, Azure DevOps, CI/CD (Jenkins, GitHub Actions), GitOps, Nexus, Git"),
    ("Monitoring", "Datadog, Prometheus, Grafana"),
    ("Systems", "Linux (Ubuntu), Windows Server, Microsoft 365, Google Workspace, Exchange, Active Directory, Commvault"),
    ("Networking and security", "Cisco, Fortinet SD-WAN, Cloudflare, Caddy, Traefik, SonarQube, Trivy"),
    ("AI", "LLM integration, AI automation, Ollama, Claude, ChatGPT, Gemini, Copilot, Cursor, Antigravity"),
]

ROLES = [
    ("Full Stack &amp; DevOps Engineer", "Apr 2026 - Present", "Bassetti Group (TEEXMA), Tunis", [
        "Develop backend (.NET, Delphi, Python, SQL Server) and frontend (Angular, TypeScript) features for TEEXMA, the technical data platform of a group with over 1,000 industrial clients (aerospace, energy, pharma).",
        "Reduced TEEXMA build and test times on Jenkins; automate delivery (Docker, Terraform) and monitor with Datadog.",
        "Administer AI tools (Claude, ChatGPT, Gemini, Copilot, Cursor, Antigravity) and integrate AI into applications.",
    ]),
    ("Founder", "Jan 2026 - Present", 'Axynoxia, self-employed, <a href="https://www.axynoxia.com">axynoxia.com</a>', [
        "Delivered 8 client projects, leading the engineering team, marketing, sales and client relations.",
        "Built a FIFA World Cup 2026 ticketing shop (Next.js, Prisma) with Stripe, Mollie and PayPal, and signed QR tickets.",
        "Released a Flutter and Firebase app on the App Store and Google Play, with table reservations and live scores.",
        "Build AxyCore, a multi-tenant platform (Go, PostgreSQL, React, React Native) with row-level security and audit logs.",
        "Configure servers and reverse proxies (Docker, Caddy, Traefik, Cloudflare Tunnel), automated with GitOps.",
        "Administer Google Cloud (GCP) and Google Workspace.",
        "Build Shopify stores, and automate marketing, prospecting and client communication with AI.",
    ]),
    ("Infrastructure Consultant", "Oct 2025 - Apr 2026", "RFC (Microsoft Gold CSP Partner), Ariana", [
        "Built live monitoring of 2 Azure Stack Hub datacenters (Python, Prometheus, Grafana) at 15-second resolution.",
        "Engineered hybrid cloud on Azure and Azure Stack Hub, with Fortinet SD-WAN, Cisco and Commvault backups.",
        "Administered Microsoft 365, Exchange and Active Directory, and automated servers with Bash and PowerShell.",
        "Contributed to presales, worked on Azure DevOps and ran client workshops on cloud security.",
    ]),
    ("DevOps Platform Engineer (Final Year Project)", "Feb 2025 - Aug 2025", "RFC, Ariana", [
        "Built QuickOps (React, Express, FastAPI), where an LLM analyzes a Git repository and recommends VM or Kubernetes.",
        "Automated both deployment paths with Terraform, Ansible, AKS, Jenkins and SonarQube, validated on 2 applications.",
    ]),
    ("Cloud &amp; Full Stack Engineer Intern", "Jul 2024 - Aug 2024", "RFC, Ariana", [
        "Built an intern management application and deployed it on AWS EKS with Jenkins, Terraform and GitHub Actions.",
    ]),
]


HEADLINE_FR = "Ingénieur logiciel | Full Stack, Cloud &amp; DevOps"

SUMMARY_FR = "Ingénieur logiciel spécialisé en architecture cloud et DevOps, de la première ligne de code à la production. Je développe des backends et des frontends, j'automatise leur livraison sur Azure, AWS et Kubernetes avec le CI/CD et l'infrastructure as code, et j'intègre l'IA. Fondateur d'Axynoxia, avec 8 projets clients livrés."

LABELS_FR = ["Langages", "Backend", "Frontend et mobile", "Bases de données", "Cloud", "DevOps", "Supervision", "Systèmes", "Réseau et sécurité", "IA"]
SKILLS_FR = [(label, value) for label, (_, value) in zip(LABELS_FR, SKILLS, strict=True)]
SKILLS_FR[-1] = ("IA", SKILLS[-1][1].replace("LLM integration, AI automation", "Intégration de LLM, automatisation par IA"))

ROLES_FR = [
    ("Ingénieur Full Stack &amp; DevOps", "Avr. 2026 - Présent", "Bassetti Group (TEEXMA), Tunis", [
        "Développement backend (.NET, Delphi, Python, SQL Server) et frontend (Angular, TypeScript) de TEEXMA, plateforme de données techniques d'un groupe de plus de 1 000 clients industriels (aéronautique, énergie, pharmacie).",
        "Réduction des temps de build et de test de TEEXMA sur Jenkins ; livraison avec Docker et Terraform, suivi Datadog.",
        "Administration d'outils d'IA (Claude, ChatGPT, Gemini, Copilot, Cursor, Antigravity) et intégration de l'IA.",
    ]),
    ("Fondateur", "Janv. 2026 - Présent", 'Axynoxia, indépendant, <a href="https://www.axynoxia.com">axynoxia.com</a>', [
        "8 projets clients livrés : direction de l'équipe d'ingénierie, marketing, ventes et relation client.",
        "Billetterie Coupe du monde FIFA 2026 (Next.js, Prisma) avec Stripe, Mollie, PayPal et billets QR signés.",
        "Application Flutter et Firebase publiée sur l'App Store et Google Play : réservation de tables et scores en direct.",
        "Développement d'AxyCore, plateforme multi-tenant (Go, PostgreSQL, React, React Native) : RLS et journaux d'audit.",
        "Configuration de serveurs et reverse proxies (Docker, Caddy, Traefik, Cloudflare Tunnel), automatisée en GitOps.",
        "Administration de Google Cloud (GCP) et Google Workspace.",
        "Boutiques Shopify ; automatisation du marketing, de la prospection et de la communication client avec l'IA.",
    ]),
    ("Consultant infrastructure", "Oct. 2025 - Avr. 2026", "RFC (Microsoft Gold CSP Partner), Ariana", [
        "Supervision en direct de 2 datacenters Azure Stack Hub (Python, Prometheus, Grafana), résolution de 15 secondes.",
        "Cloud hybride Azure et Azure Stack Hub, avec Fortinet SD-WAN, Cisco et sauvegardes Commvault.",
        "Administration de Microsoft 365, Exchange et Active Directory ; automatisation avec Bash et PowerShell.",
        "Participation à l'avant-vente, travail sur Azure DevOps et ateliers clients sur la sécurité cloud.",
    ]),
    ("Ingénieur plateforme DevOps (PFE)", "Févr. 2025 - Août 2025", "RFC, Ariana", [
        "Création de QuickOps (React, Express, FastAPI) : un LLM analyse un dépôt Git et recommande VM ou Kubernetes.",
        "Déploiements automatisés avec Terraform, Ansible, AKS, Jenkins et SonarQube, validés sur 2 applications.",
    ]),
    ("Stagiaire ingénieur cloud et full stack", "Juil. 2024 - Août 2024", "RFC, Ariana", [
        "Application de gestion des stagiaires déployée sur AWS EKS avec Jenkins, Terraform et GitHub Actions.",
    ]),
]


def row(title, date, place):
    return f'<div class="row"><h3>{title} <span class="place">| {place}</span></h3><span class="date">{date}</span></div>\n'


def page(lang, title, headline, contact, summary, skills, roles, education, languages, headings):
    skills = "".join(f"<p><b>{k}{' ' if lang == 'fr' else ''}:</b> {v}</p>\n" for k, v in skills)
    roles = "".join(row(t, d, p) + "<ul>" + "".join(f"<li>{b}</li>" for b in bullets) + "</ul>\n" for t, d, p, bullets in roles)
    return f"""<!DOCTYPE html>
<html lang="{lang}"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>
<header><h1>Tamim Hmizi</h1>
<p class="headline">{headline}</p>
{contact}</header>
<h2>{headings[0]}</h2>
<p>{summary}</p>
<h2>{headings[1]}</h2>
{skills}<h2>{headings[2]}</h2>
{roles}<h2>{headings[3]}</h2>
{education}<h2>{headings[4]}</h2>
<p>{languages}</p>
</body></html>"""


CVS = {
    "resume-en.pdf": page(
        "en", "Tamim Hmizi - Software Engineer CV", HEADLINE, CONTACT, SUMMARY, SKILLS, ROLES,
        row("Software Engineering Degree", "2020 - 2025", "ESPRIT, Ariana. Specialization: Cloud Architecture and DevOps (ArcTIC)"),
        "English (C1, IELTS Academic 7.0) | French (B2) | Arabic (native)",
        ["Summary", "Skills", "Experience", "Education", "Languages"]),
    "cv-fr.pdf": page(
        "fr", "Tamim Hmizi - CV Ingénieur logiciel", HEADLINE_FR, CONTACT.replace("Tunisia", "Tunisie"), SUMMARY_FR, SKILLS_FR, ROLES_FR,
        row("Diplôme d'ingénieur en génie logiciel", "2020 - 2025", "ESPRIT, Ariana. Spécialité : architecture cloud et DevOps (ArcTIC)"),
        "Anglais (C1, IELTS Academic 7.0) | Français (B2) | Arabe (langue maternelle)",
        ["Profil", "Compétences", "Expérience professionnelle", "Formation", "Langues"]),
}


def find_chrome():
    candidates = [os.environ.get("CHROME"), shutil.which("chrome"), shutil.which("google-chrome")]
    candidates += [Path(os.environ[v]) / "Google/Chrome/Application/chrome.exe" for v in ("ProgramFiles", "ProgramFiles(x86)", "LOCALAPPDATA") if v in os.environ]
    for candidate in candidates:
        if candidate and Path(candidate).is_file():
            return str(candidate)
    sys.exit("Google Chrome not found: set CHROME to its path")


def main():
    chrome = find_chrome()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
        work = Path(folder)

        def run(*args):
            subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-first-run", f"--user-data-dir={work / 'profile'}", *args],
                           check=True, capture_output=True, timeout=50)

        for name, html in CVS.items():
            source = work / f"{name}.html"
            source.write_text(html, encoding="utf-8")
            run("--no-pdf-header-footer", f"--print-to-pdf={work / name}", source.as_uri())
            pages = len(re.findall(rb"/Type\s*/Page\b", (work / name).read_bytes()))
            if pages != 1:
                sys.exit(f"{name}: expected 1 page, got {pages}")

        svg = (PUBLIC / "og-image.svg").read_text(encoding="utf-8")
        card = work / "card.html"
        card.write_text(f'<!DOCTYPE html><meta charset="utf-8"><style>body{{margin:0}}svg{{display:block}}</style>{svg}', encoding="utf-8")
        run("--hide-scrollbars", "--window-size=1200,630", f"--screenshot={work / 'og-image.png'}", card.as_uri())
        size = struct.unpack(">II", (work / "og-image.png").read_bytes()[16:24])
        if size != (1200, 630):
            sys.exit(f"og-image.png: expected 1200x630, got {size}")

        if "--check" not in sys.argv:
            for name in [*CVS, "og-image.png"]:
                shutil.copyfile(work / name, PUBLIC / name)
        print("ok:", ", ".join([*CVS, "og-image.png"]))


if __name__ == "__main__":
    main()
