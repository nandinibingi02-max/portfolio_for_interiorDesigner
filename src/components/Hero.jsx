import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { projects } from "../data/projects";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const heroProject = projects.find((project) => project.featured);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-20">
      <motion.div
        className="absolute inset-0 z-0 opacity-70"
        style={{ y }}
        aria-hidden="true"
      >
        <img
          src={heroProject.image}
          alt="Luxury cafe interior design by Bingi Gouri Shanker"
          className="h-full w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </motion.div>

      <div className="section-shell flex min-h-[calc(100vh-5rem)] items-center">
        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-xl"
          >
            <Sparkles size={16} className="text-champagne" />
            <span className="text-sm font-bold text-smoke">Interior Designer & 3D Visualization Specialist</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl font-display text-[clamp(2.15rem,4.9vw,5.25rem)] font-bold leading-[0.98] tracking-normal text-pearl"
          >
            Transforming Spaces Into Elegant Experiences
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-6 max-w-2xl text-base font-normal leading-7 text-smoke sm:text-lg sm:leading-8"
          >
            Creative and dedicated Interior Designer specializing in interior and exterior design, 3D modelling and realistic visualization.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-8 grid max-w-3xl grid-cols-3 gap-3 sm:mt-10 sm:gap-5"
          >
            {[
              ["2+", "Years Experience"],
              ["1", "Year Training"],
              ["50+", "Visual Renders"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-ink/35 p-3 text-center sm:p-4">
                <strong className="block font-sans text-2xl font-black text-champagne sm:text-4xl">{value}</strong>
                <span className="mt-1 block text-[0.6rem] font-bold uppercase leading-4 tracking-widest text-smoke sm:text-xs">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
