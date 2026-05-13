import { motion } from "framer-motion";
import { DraftingCompass, Lamp, Layers3, Ruler, Sparkles, Wand2 } from "lucide-react";
import Reveal from "./Reveal";

const skills = [
  { name: "AutoCAD", value: 92, icon: Ruler },
  { name: "3ds Max", value: 93, icon: Layers3 },
  { name: "Space Planning", value: 90, icon: DraftingCompass },
  { name: "Interior Rendering", value: 86, icon: Wand2 },
  { name: "3D Visualization", value: 91, icon: Sparkles },
  { name: "Lighting Design", value: 84, icon: Lamp },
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
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.name} delay={index * 0.05} className="group glass-panel rounded-[2rem] p-6 transition hover:-translate-y-2 hover:border-champagne/45">
              <div className="mb-9 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-champagne/15 text-champagne transition group-hover:bg-champagne group-hover:text-ink">
                  <Icon size={24} />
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
      </div>
    </section>
  );
}
