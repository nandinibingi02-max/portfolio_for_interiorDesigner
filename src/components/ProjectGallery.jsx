import { useEffect, useRef, useState } from "react";
import ProjectImageViewer from "./ProjectImageViewer";
import Reveal from "./Reveal";

function makePlaceholders(gallery) {
  return Array.from({ length: gallery.placeholderCount }, (_, index) => ({
    id: `${gallery.slug}-placeholder-${index + 1}`,
    title: `Project ${String(index + 1).padStart(2, "0")}`,
    image: "",
    description: "Project image placeholder",
    placeholder: true,
  }));
}

function GalleryItem({ project, index, onClick, duplicate }) {
  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      onClick={(event) => {
        event.preventDefault();
        onClick(index);
      }}
      aria-label={`Open ${project.title}`}
      className="group relative aspect-[4/3] w-[min(78vw,380px)] shrink-0 rounded-[1.5rem] border border-white/10 bg-white/[0.035] text-left shadow-luxe transition duration-300 hover:border-champagne/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:w-[340px] lg:w-[380px]"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          fetchPriority={index < 3 ? "high" : "low"}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="absolute inset-3 flex flex-col items-center justify-center rounded-[1.1rem] border border-dashed border-champagne/25 bg-white/[0.02]">
          <span className="font-display text-sm font-semibold tracking-[0.18em] text-champagne/75">
            {project.title}
          </span>
          <span className="mt-2 text-xs text-smoke">Image placeholder</span>
        </span>
      )}
    </button>
  );
}

export default function ProjectGallery({ gallery, index }) {
  const projects = gallery.projects.length ? gallery.projects : makePlaceholders(gallery);
  const scrollDuration = gallery.scrollDuration * (projects.length / (gallery.placeholderCount || projects.length || 1));
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const isViewerOpen = selectedIndex !== null;
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const suppressClickRef = useRef(false);

  const beginSwipe = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const track = trackRef.current;
    const animation = track?.getAnimations()[0];
    const duration = animation?.effect?.getComputedTiming().duration;
    if (!track || !animation || !Number.isFinite(duration) || isViewerOpen) return;

    const captureTarget = event.target.closest?.("button") ?? event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startTime: Number(animation.currentTime) || 0,
      duration,
      groupWidth: track.scrollWidth / 2,
      animation,
      captureTarget,
      moved: false,
    };
    setIsDragging(true);
    captureTarget.setPointerCapture(event.pointerId);
  };

  const moveSwipe = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 6) drag.moved = true;
    if (!drag.moved) return;

    suppressClickRef.current = true;
    const shiftedTime = drag.startTime - (delta / drag.groupWidth) * drag.duration;
    drag.animation.currentTime = ((shiftedTime % drag.duration) + drag.duration) % drag.duration;
  };

  const endSwipe = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (drag.moved) suppressClickRef.current = true;
    dragRef.current = null;
    setIsDragging(false);
    if (drag.moved) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  };

  const showPrevious = () => {
    setSelectedIndex((current) => (current - 1 + projects.length) % projects.length);
  };
  const showNext = () => {
    setSelectedIndex((current) => (current + 1) % projects.length);
  };

  useEffect(() => {
    if (!isViewerOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isViewerOpen, projects.length]);

  const renderItems = (duplicate = false) =>
    projects.map((project, itemIndex) => (
      <GalleryItem
        key={`${project.id}${duplicate ? "-loop" : ""}`}
        project={project}
        index={itemIndex}
        onClick={setSelectedIndex}
        duplicate={duplicate}
      />
    ));

  return (
    <Reveal delay={index * 0.06}>
      <section aria-labelledby={`${gallery.slug}-heading`}>
        <h3
          id={`${gallery.slug}-heading`}
          className="mb-6 font-display text-3xl font-bold leading-tight text-pearl sm:mb-8 sm:text-4xl"
        >
          {gallery.title}
        </h3>

        {projects.length > 0 && (
          <div
            className="project-gallery-row touch-pan-y overflow-hidden py-2"
            aria-label={`${gallery.title} image gallery`}
            onPointerDown={beginSwipe}
            onPointerMove={moveSwipe}
            onPointerUp={endSwipe}
            onPointerCancel={endSwipe}
            onClickCapture={(event) => {
              if (!suppressClickRef.current) return;
              event.preventDefault();
              event.stopPropagation();
              suppressClickRef.current = false;
            }}
          >
            <div
              ref={trackRef}
              className={`project-gallery-track flex w-max ${isViewerOpen || isDragging ? "is-paused" : ""}`}
              style={{ "--gallery-duration": `${scrollDuration}s` }}
            >
              <div className="flex shrink-0 gap-5 pr-5">
                {renderItems()}
              </div>
              <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
                {renderItems(true)}
              </div>
            </div>
          </div>
        )}
      </section>

      <ProjectImageViewer
        project={isViewerOpen ? projects[selectedIndex] : null}
        index={selectedIndex ?? 0}
        total={projects.length}
        onClose={() => setSelectedIndex(null)}
        onPrevious={showPrevious}
        onNext={showNext}
      />
    </Reveal>
  );
}
