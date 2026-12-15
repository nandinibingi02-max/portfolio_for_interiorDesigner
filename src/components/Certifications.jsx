import { Award, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

const certifications = [
  {
    title: "AutoCAD & 3ds Max",
    institution: "AIA Academy, Masab Tank",
    details: "Coursework in 2D drafting, 3D modelling and interior design fundamentals.",
  },
  {
    title: "SketchUp & D5 Render",
    institution: "CAD Desk, Mehdipatnam",
    details: "Coursework in 3D modelling, interior design visualization and realistic rendering.",
  },
];

export default function Certifications() {
  return (
    <section className="section-shell">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="eyebrow">Certifications</p>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-pearl sm:text-6xl">
            Professional training foundation.
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((certification, index) => (
            <Reveal key={certification.title} delay={index * 0.08} className="glass-panel rounded-[2rem] p-7">
              <div className="mb-12 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne text-ink">
                  {index === 0 ? <Award size={25} /> : <BadgeCheck size={25} />}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-champagne">Certificate</span>
              </div>
              <h3 className="text-2xl font-extrabold text-pearl">{certification.title}</h3>
              <p className="mt-3 font-semibold leading-7 text-champagne">{certification.institution}</p>
              <p className="mt-3 leading-7 text-smoke">{certification.details}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
