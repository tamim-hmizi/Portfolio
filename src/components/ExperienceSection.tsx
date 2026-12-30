import React from "react";
import { experiences } from "../data/experience";
import { asset } from "../lib/asset";

const ExperienceSection: React.FC = () => (
  <section id="experience" className="py-10">
    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Experience</h2>
    <ol className="space-y-7">
      {experiences.map(({ title, company, place, period, href, logo, bullets }) => (
        <li key={`${title} ${company}`} className="flex gap-4 md:gap-5">
          <span
            className={`w-11 h-11 md:w-14 md:h-14 shrink-0 rounded-lg overflow-hidden p-1 ${
              company === "Axynoxia" ? "bg-gray-900 border border-gray-700" : "bg-white"
            }`}
          >
            {/* The Axynoxia file has a wide empty margin and thin lines. */}
            <img
              src={asset(logo)}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className={`w-full h-full object-contain ${company === "Axynoxia" ? "scale-150 brightness-150" : ""}`}
            />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4">
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="text-sm text-yellow-500 whitespace-nowrap">{period}</p>
            </div>
            <p className="text-gray-400">
              {href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-yellow-400">
                  {company}
                </a>
              ) : (
                company
              )}
              {`, ${place}`}
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-gray-300">
              {bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default ExperienceSection;
