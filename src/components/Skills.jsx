import { motion } from "framer-motion";
import Reveal from "./Reveal";

const softwareSkills = [
  { name: "AutoCAD", value: 92, logo: "/assets/software-logos/autocad.svg" },
  { name: "3ds Max", value: 93, logo: "/assets/software-logos/3ds-max-mark.png" },
  { name: "SketchUp", value: 95, logo: "/assets/software-logos/sketchup.svg" },
  { name: "V-Ray", value: 98, logo: "/assets/software-logos/vray-mark.svg" },
  { name: "D5 Render", value: 85, logo: "/assets/software-logos/d5-render-mark.png" },
];

const technicalSkills = [
  "Interior & Exterior Design",
  "2D Drafting & Working Drawings",
  "3D Modelling & Rendering",
  "Space Planning",
  "Furniture Layout Design",
  "Architectural Elevation Design",
  "Material & Texture Selection",
  "Design Development",
];

export default function Skills() {
  return (
    <section id="skills" className="section-shell scroll-mt-24">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">Technical craft</p>
        <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-pearl sm:text-6xl">
          Skills that turn concepts into convincing interior visuals.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {softwareSkills.map((skill, index) => {
          return (
            <Reveal key={skill.name} delay={index * 0.05} className="group glass-panel rounded-[2rem] p-6 transition hover:-translate-y-2 hover:border-champagne/45">
              <div className="mb-9 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne/15 text-champagne transition group-hover:bg-champagne group-hover:text-ink">
                  <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className={`object-contain ${
                      skill.name === "3ds Max"
                        ? "h-12 w-12"
                        : skill.name === "V-Ray"
                          ? "h-12 w-12"
                          : "max-h-10 max-w-12"
                    }`}
                  />
                </span>
                <span className="font-display text-4xl font-bold text-champagne">{skill.value}%</span>
              </div>
              <h3 className="text-2xl font-extrabold text-ivory">{skill.name}</h3>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-antique to-champagne"
                />
              </div>
            </Reveal>
          );
        })}
        <Reveal
          delay={0.25}
          className="glass-panel rounded-[2rem] p-6 md:col-span-2 xl:col-span-1"
        >
          <h3 className="mb-5 inline-flex rounded-xl bg-champagne/15 px-4 py-2 text-lg font-extrabold text-champagne">Technical Skills</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-2">
            {technicalSkills.map((skill) => (
              <p key={skill} className="text-[0.8rem] leading-5 text-ivory">
                {skill}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
