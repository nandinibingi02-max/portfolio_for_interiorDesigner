import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { projects } from "../data/projects";
import Reveal from "./Reveal";

export default function FeaturedProject() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 70]);
  const project = projects.find((item) => item.featured);

  return (
    <section ref={ref} className="section-shell scroll-mt-24">
      <div className="grid overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/[0.055] shadow-luxe lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative min-h-[520px] overflow-hidden">
          <motion.img
            style={{ y }}
            src={project.image}
            alt={project.title}
            className="absolute inset-0 h-[115%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute bottom-7 left-7 rounded-full border border-white/15 bg-ink/55 px-5 py-3 text-sm font-extrabold text-champagne backdrop-blur-xl">
            Featured Cafe Design
          </div>
        </div>

        <div className="flex flex-col justify-center p-7 sm:p-12 xl:p-16">
          <Reveal>
            <p className="eyebrow">Signature project</p>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-pearl sm:text-6xl">
              {project.title}
            </h2>
            <p className="mt-7 text-lg leading-8 text-smoke">
              The Elvino Cafe concept is designed to feel warm, premium, and memorable from the first step inside. The feature wall uses marble texture and a bold brand mark as the visual anchor, while glowing arches and pendant lights create a strong hospitality mood.
            </p>
            <p className="mt-5 text-lg leading-8 text-smoke">
              Seating is arranged for comfort and flow, with patterned flooring adding movement and identity. The lighting concept highlights the counter, wall forms, and dining area without overpowering the customer experience.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-9 grid gap-3 sm:grid-cols-3">
            {["Brand Wall", "Warm Lighting", "Customer Flow"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-ink/35 p-4 text-sm font-extrabold text-ivory">
                {item}
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
