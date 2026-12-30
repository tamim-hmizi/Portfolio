import React from "react";

const NAV_LINKS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Navbar: React.FC = () => (
  <nav aria-label="Primary" className="fixed top-0 left-0 w-full z-40 bg-black/70 backdrop-blur-md border-b border-yellow-600/20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
      <a href="#home" className="hidden sm:block font-bold text-white hover:text-yellow-500 transition-colors">
        Tamim Hmizi
      </a>
      <div className="flex w-full sm:w-auto justify-between sm:gap-6 text-sm font-medium">
        {NAV_LINKS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} className="py-2 text-gray-200 hover:text-yellow-400 transition-colors">
            {label}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

export default Navbar;
