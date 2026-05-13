import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Sparkles } from "lucide-react";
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
            className="font-display text-[clamp(2.6rem,5.8vw,6.4rem)] font-bold leading-[0.95] tracking-normal text-pearl"
          >
            Transforming Spaces Into Elegant Experiences
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-8 max-w-3xl text-lg leading-8 text-smoke sm:text-xl"
          >
            Bingi Gouri Shanker creates refined residential and commercial interiors through precise 2D drafting, cinematic 3D visualization, and thoughtful space planning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-champagne px-7 py-4 font-extrabold text-ink transition hover:scale-[1.03] hover:bg-pearl"
            >
              View Projects
              <ArrowDownRight className="transition group-hover:translate-x-1 group-hover:translate-y-1" size={19} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-7 py-4 font-extrabold text-ivory backdrop-blur-xl transition hover:border-champagne/60 hover:text-champagne"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
          className="absolute bottom-8 right-[max(14px,calc((100vw-1500px)/2))] hidden w-[360px] rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 shadow-luxe backdrop-blur-2xl xl:block"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              ["2+", "Years Experience"],
              ["1", "Year Training"],
              ["35+", "Visual Renders"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl border border-white/10 bg-ink/35 p-4">
                <strong className="block font-sans text-4xl font-black text-champagne">{value}</strong>
                <span className="mt-1 block text-xs font-bold uppercase tracking-widest text-smoke">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
