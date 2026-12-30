import React from "react";
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { asset } from "../lib/asset";

const button = "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold transition-colors";
const link = "inline-flex items-center gap-2 py-1 hover:text-yellow-400 transition-colors";

const ProfileSection: React.FC = () => (
  <section id="home" className="pt-24 md:pt-32 pb-12 flex flex-col-reverse md:flex-row items-center gap-8 md:gap-14">
    <div className="flex-1 text-center md:text-left">
      <h1 className="text-4xl md:text-6xl font-bold text-white">Tamim Hmizi</h1>
      <p className="mt-3 text-lg md:text-2xl font-semibold text-yellow-500">Software Engineer | Full Stack, Cloud &amp; DevOps</p>
      <p className="mt-5 text-lg text-gray-300 leading-relaxed">
        I take products from first line of code to production: backends, frontends, and automated delivery on Azure, AWS and
        Kubernetes. Full Stack &amp; DevOps Engineer at Bassetti Group and founder of Axynoxia, with 8 client projects delivered.
      </p>
      <div className="mt-7 flex flex-wrap justify-center md:justify-start gap-3">
        <a
          href={asset("resume-en.pdf")}
          download="Tamim-Hmizi-Resume-EN.pdf"
          className={`${button} bg-yellow-500 text-gray-900 hover:bg-yellow-400`}
        >
          <FaFileAlt aria-hidden="true" /> Resume (EN)
        </a>
        <a
          href={asset("cv-fr.pdf")}
          download="Tamim-Hmizi-CV-FR.pdf"
          className={`${button} border border-yellow-500/60 text-yellow-400 hover:bg-yellow-500/10`}
        >
          <FaFileAlt aria-hidden="true" /> CV (FR)
        </a>
      </div>
      <div className="mt-5 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-1 text-gray-300">
        <a href="mailto:tamimhmizi@icloud.com" className={link}>
          <FaEnvelope aria-hidden="true" /> Email
        </a>
        <a href="https://www.linkedin.com/in/tamimhmizi/" target="_blank" rel="noopener noreferrer" className={link}>
          <FaLinkedin aria-hidden="true" /> LinkedIn
        </a>
        <a href="https://github.com/tamim-hmizi" target="_blank" rel="noopener noreferrer" className={link}>
          <FaGithub aria-hidden="true" /> GitHub
        </a>
      </div>
    </div>
    <img
      src={asset("me.jpg")}
      alt="Tamim Hmizi, software engineer"
      width={256}
      height={256}
      fetchPriority="high"
      className="w-36 h-36 md:w-64 md:h-64 shrink-0 rounded-full border-4 border-yellow-500 object-cover"
      style={{ objectPosition: "center 90%" }}
    />
  </section>
);

export default ProfileSection;
