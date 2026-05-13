import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur-2xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35 }}
            className="relative grid max-h-[92vh] w-[min(1200px,100%)] overflow-hidden rounded-[2rem] border border-white/10 bg-night shadow-luxe lg:grid-cols-[1.2fr_0.8fr]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-ink/70 text-ivory backdrop-blur-xl transition hover:bg-champagne hover:text-ink"
              aria-label="Close project preview"
            >
              <X size={20} />
            </button>
            <img src={project.image} alt={project.title} className="h-full max-h-[92vh] min-h-[360px] w-full object-cover" />
            <div className="flex flex-col justify-end p-7 sm:p-10">
              <p className="eyebrow">{project.category}</p>
              <h3 className="mt-4 font-display text-4xl font-bold leading-tight text-pearl">{project.title}</h3>
              <p className="mt-6 text-lg leading-8 text-smoke">{project.description}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
