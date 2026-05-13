import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { categories, projects } from "../data/projects";
import ProjectModal from "./ProjectModal";
import Reveal from "./Reveal";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="section-shell scroll-mt-24">
      <div className="grid gap-8">
        <Reveal>
          <p className="eyebrow">My Portfolio gallery</p>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-pearl sm:text-4xl xl:whitespace-nowrap xl:text-[2.5rem] 2xl:text-[3rem]">
            Visual work that sells the space before it is built.
          </h2>
        </Reveal>
        <Reveal>
          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap rounded-full border px-5 py-3 text-sm font-extrabold transition ${
                  activeCategory === category
                    ? "border-champagne bg-champagne text-ink"
                    : "border-white/10 bg-white/[0.06] text-smoke hover:border-champagne/50 hover:text-ivory"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <motion.div layout className="mt-12 grid auto-rows-[310px] grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.45, delay: index * 0.025 }}
              onClick={() => setSelectedProject(project)}
              className={`group relative cursor-zoom-in overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[0.04] shadow-luxe ${
                project.featured ? "md:col-span-2 md:row-span-2" : ""
              } ${project.tall ? "xl:row-span-2" : ""}`}
            >
              <img
                src={project.image}
                alt={project.title}
                loading={index < 4 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:saturate-125"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent opacity-95" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="eyebrow">{project.category.replace(" Designs", "")}</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight text-pearl">{project.title}</h3>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-smoke">{project.description}</p>
              </div>
              <div className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-ivory opacity-0 backdrop-blur-xl transition group-hover:opacity-100">
                Preview
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
