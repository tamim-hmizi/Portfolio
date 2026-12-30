import React from "react";
import { skills } from "../data/skills";

const SkillsSection: React.FC = () => (
  <section id="skills" className="py-10">
    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Skills</h2>
    <dl className="grid md:grid-cols-2 gap-x-10 gap-y-4">
      {skills.map(({ title, items }) => (
        <div key={title}>
          <dt className="font-semibold text-yellow-500">{title}</dt>
          <dd className="text-gray-300">{items}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default SkillsSection;
