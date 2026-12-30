import React from "react";
import { projects, type ProjectLink } from "../data/projects";
import { asset } from "../lib/asset";

const ExternalLink: React.FC<ProjectLink> = ({ label, url }) => (
  <a href={url} target="_blank" rel="noopener noreferrer" className="text-yellow-400 underline underline-offset-4 hover:text-yellow-300">
    {label}
  </a>
);

const ProjectsSection: React.FC = () => (
  <section id="projects" className="py-10">
    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Projects</h2>
    <ul className="grid sm:grid-cols-2 lg:grid-cols-6 gap-5">
      {projects.map(({ title, context, description, tech, image, imageAlt, links }, index) => (
        <li
          key={title}
          className={`flex flex-col rounded-xl overflow-hidden bg-gray-800/60 border border-gray-700 ${
            index < 4 ? "lg:col-span-3" : "lg:col-span-2"
          }`}
        >
          <img
            src={asset(image)}
            alt={imageAlt ?? `${title} screenshot`}
            width={960}
            height={600}
            loading="lazy"
            className="w-full h-auto"
          />
          <div className="flex flex-col flex-1 p-4">
            <p className="text-sm text-yellow-500">{context}</p>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1 text-gray-300">{description}</p>
            <p className="mt-2 text-sm text-gray-400">{tech.join(", ")}</p>
            {links.length > 0 && (
              <p className="mt-auto pt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {links.map((item) => (
                  <ExternalLink key={item.url} {...item} />
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default ProjectsSection;
