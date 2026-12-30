import React from "react";
import Navbar from "./components/Navbar";
import ProfileSection from "./components/ProfileSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";

// overflow-x-clip, not overflow-x-hidden: `overflow-x: hidden` forces the
// computed `overflow-y` to `auto`, turning the root div into a second scroll
// container nested inside the document scroller. `clip` contains the same
// horizontal overflow without creating a scroll container.
const App: React.FC = () => (
  <div className="page-bg font-sans text-gray-200 overflow-x-clip min-h-screen">
    <a href="#content" className="skip-link">
      Skip to content
    </a>
    <Navbar />
    <main id="content" tabIndex={-1} className="max-w-5xl mx-auto px-4 sm:px-6">
      <ProfileSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  </div>
);

export default App;
