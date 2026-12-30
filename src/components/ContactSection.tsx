import React from "react";

const link = "text-yellow-400 underline underline-offset-4 hover:text-yellow-300 break-words";
const heading = "text-2xl md:text-3xl font-bold text-white mb-4";

const ContactSection: React.FC = () => (
  <div className="py-10 pb-16 grid md:grid-cols-2 lg:grid-cols-3 gap-10 text-gray-300">
    <section id="education">
      <h2 className={heading}>Education</h2>
      <p className="font-semibold text-white">Software Engineering Degree</p>
      <p>ESPRIT, Ariana, 2020 to 2025</p>
      <p>Specialization: Cloud Architecture and DevOps (ArcTIC)</p>
    </section>
    <section id="languages">
      <h2 className={heading}>Languages</h2>
      <ul className="space-y-1">
        <li>English: C1 (IELTS Academic 7.0)</li>
        <li>French: B2</li>
        <li>Arabic: native</li>
      </ul>
    </section>
    <section id="contact">
      <h2 className={heading}>Contact</h2>
      <ul className="space-y-1">
        <li>
          Email: <a href="mailto:tamimhmizi@icloud.com" className={link}>tamimhmizi@icloud.com</a>
        </li>
        <li>
          Client work: <a href="mailto:tamim.hmizi@axynoxia.com" className={link}>tamim.hmizi@axynoxia.com</a>
        </li>
        <li>
          Phone: <a href="tel:+21654886068" className={link}>+216 54 886 068</a>
        </li>
        <li>Ariana, Tunisia</li>
      </ul>
    </section>
  </div>
);

export default ContactSection;
