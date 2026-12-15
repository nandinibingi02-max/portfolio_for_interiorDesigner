import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { createPortal } from "react-dom";

export default function ProjectImageViewer({ project, index, total, onClose, onPrevious, onNext }) {
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-image-viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/90 p-4 backdrop-blur-2xl sm:p-8"
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="relative flex max-h-[90vh] w-[min(1100px,100%)] flex-col overflow-hidden rounded-[1.7rem] border border-white/10 bg-night shadow-luxe"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} preview`}
          >
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
            <div>
              <p className="eyebrow">Project Preview</p>
              <h3 className="mt-1 font-display text-xl font-bold text-pearl sm:text-2xl">{project.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-ivory transition hover:border-champagne/50 hover:bg-champagne hover:text-ink"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative grid min-h-0 flex-1 place-items-center overflow-hidden bg-black/20 p-4 sm:p-8">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                decoding="async"
                className="max-h-[68vh] w-full object-contain"
              />
            ) : (
              <div className="grid aspect-[4/3] max-h-[68vh] w-full max-w-3xl place-items-center rounded-xl border border-dashed border-champagne/25 bg-white/[0.025] text-center">
                <div>
                  <p className="font-display text-lg font-semibold tracking-[0.18em] text-champagne/75">{project.title}</p>
                  <p className="mt-2 text-sm text-smoke">Image placeholder</p>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous project"
              className="absolute left-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/75 text-ivory backdrop-blur transition hover:border-champagne/50 hover:text-champagne sm:left-8"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="absolute right-5 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-ink/75 text-ivory backdrop-blur transition hover:border-champagne/50 hover:text-champagne sm:right-8"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="border-t border-white/10 px-5 py-3 text-center text-xs tracking-[0.15em] text-smoke sm:px-7">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
