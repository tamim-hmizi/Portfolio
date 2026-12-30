import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { experiences } from "../experience";
import { projects } from "../projects";
import { skills } from "../skills";
import { render } from "../../entry-server";

const publicDir = resolve(__dirname, "../../../public");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Oct 2025 to Apr 2026" -> [202510, 202604]; "Present" -> Infinity. */
function parsePeriod(period: string): [number, number] {
  const [range] = period.split(" | ");
  const [from, to] = range.split(" to ");
  const month = (text: string) => {
    if (text === "Present") return Number.POSITIVE_INFINITY;
    const [name, year] = text.split(" ");
    const index = MONTHS.indexOf(name);
    if (index < 0 || !/^\d{4}$/.test(year)) throw new Error(`Bad date "${text}" in "${period}"`);
    return Number(year) * 100 + index + 1;
  };
  return [month(from), month(to)];
}

describe("experience", () => {
  it("uses well-formed periods that end after they start", () => {
    for (const { title, period } of experiences) {
      const [start, end] = parsePeriod(period);
      expect(end, title).toBeGreaterThanOrEqual(start);
    }
  });

  it("is listed newest first", () => {
    const starts = experiences.map((e) => parsePeriod(e.period)[0]);
    expect(starts).toEqual([...starts].sort((a, b) => b - a));
  });

  it("never has two employers at once, apart from my own company", () => {
    const employed = experiences.filter(
      (e) => e.company !== "Axynoxia" && !/Intern|Final Year Project/.test(e.title)
    );
    const ranges = employed.map((e) => ({ title: e.title, range: parsePeriod(e.period) }));
    for (let i = 0; i < ranges.length; i++) {
      for (let j = i + 1; j < ranges.length; j++) {
        const [a, b] = [ranges[i], ranges[j]];
        // Sharing the boundary month is fine: one role ended and the next started that month.
        const overlap = Math.min(a.range[1], b.range[1]) - Math.max(a.range[0], b.range[0]);
        expect(overlap, `${a.title} / ${b.title}`).toBeLessThanOrEqual(0);
      }
    }
  });

  it("has at most one current employer besides Axynoxia", () => {
    const current = experiences.filter((e) => e.current && e.company !== "Axynoxia");
    expect(current.length).toBeLessThanOrEqual(1);
  });
});

describe("logos", () => {
  it("exist for every role", () => {
    for (const { logo } of experiences) expect(existsSync(resolve(publicDir, logo)), logo).toBe(true);
  });
});

describe("structured data", () => {
  it("describes a ProfilePage about one person", () => {
    const html = readFileSync(resolve(publicDir, "../index.html"), "utf8");
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
    expect(JSON.parse(json)).toMatchObject({
      "@type": "ProfilePage",
      mainEntity: { "@type": "Person", name: "Tamim Hmizi" },
    });
  });
});

describe("projects", () => {
  it("has unique titles", () => {
    const titles = projects.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("links only over HTTPS", () => {
    const links = projects.flatMap((p) => p.links);
    for (const { label, url } of links) expect(url, label).toMatch(/^https:\/\//);
  });

  it("gives every project an image that exists", () => {
    for (const { image } of projects) expect(existsSync(resolve(publicDir, image)), image).toBe(true);
  });
});

describe("downloads", () => {
  it.each(["resume-en.pdf", "cv-fr.pdf"])("ships %s", (file: string) => {
    expect(existsSync(resolve(publicDir, file))).toBe(true);
  });
});

describe("rendered page", () => {
  const text = render().replace(/&amp;/g, "&");

  it("contains the name, every role, project and skill group", () => {
    const expected = [
      "Tamim Hmizi</h1>",
      ...experiences.flatMap((e) => [e.title, ...e.bullets]),
      ...projects.flatMap((p) => [p.title, ...p.links.map((l) => l.url)]),
      "Languages</h2>",
      ...skills.map((s) => s.items),
    ];
    for (const item of expected) expect(text).toContain(item);
  });

  it("hides nothing from readers without JavaScript", () => {
    expect(text).not.toMatch(/opacity:\s*0/);
  });

  it("does not link the retired booking page", () => {
    expect(text.toLowerCase()).not.toContain("calendly");
  });
});
