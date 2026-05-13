import { Award, BadgeCheck } from "lucide-react";
import Reveal from "./Reveal";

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
          {["AutoCAD", "3ds Max"].map((course, index) => (
            <Reveal key={course} delay={index * 0.08} className="glass-panel rounded-[2rem] p-7">
              <div className="mb-12 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne text-ink">
                  {index === 0 ? <Award size={25} /> : <BadgeCheck size={25} />}
                </span>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-champagne">Certificate</span>
              </div>
              <h3 className="text-2xl font-extrabold text-pearl">{course}</h3>
              <p className="mt-3 leading-7 text-smoke">
                Certificate Course from Aesthetic Of Interiors Academy, focused on professional interior design workflow and visualization.
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
