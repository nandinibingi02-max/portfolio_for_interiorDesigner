import { useEffect, useRef } from "react";
import { projectGalleries } from "../data/projectGalleries";
import ProjectGallery from "./ProjectGallery";
import Reveal from "./Reveal";

const preloadPromises = new Map();
const INITIAL_IMAGES_PER_GALLERY = 3;
const PRIORITY_BATCH_SIZE = 3;
const PRELOAD_BATCH_SIZE = 2;

function preloadImage(project, priority = "low") {
  if (preloadPromises.has(project.image)) return preloadPromises.get(project.image);

  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = priority;
  image.src = project.image;
  const result = image.decode().catch((error) => {
    console.error(`Unable to preload ${project.title}: ${project.image}`, error);
    return false;
  });
  preloadPromises.set(project.image, result);
  return result;
}

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let idleHandle;
    let cancelIdle = () => {};

    const galleryProjects = projectGalleries.map((gallery) => gallery.projects);
    const prioritizedImages = [];
    const remainingImages = [];
    const initialCount = Math.min(
      INITIAL_IMAGES_PER_GALLERY,
      Math.max(...galleryProjects.map((projects) => projects.length)),
    );

    for (let index = 0; index < initialCount; index += 1) {
      galleryProjects.forEach((projects) => {
        if (projects[index]) prioritizedImages.push(projects[index]);
      });
    }

    for (let index = initialCount; ; index += 1) {
      let foundImage = false;
      galleryProjects.forEach((projects) => {
        if (!projects[index]) return;
        remainingImages.push(projects[index]);
        foundImage = true;
      });
      if (!foundImage) break;
    }

    const waitForIdle = () =>
      new Promise((resolve) => {
        if ("requestIdleCallback" in window) {
          idleHandle = window.requestIdleCallback(() => {
            idleHandle = undefined;
            resolve();
          }, { timeout: 1200 });
          cancelIdle = () => window.cancelIdleCallback(idleHandle);
        } else {
          idleHandle = window.setTimeout(() => {
            idleHandle = undefined;
            resolve();
          }, 100);
          cancelIdle = () => window.clearTimeout(idleHandle);
        }
      });

    const preloadInBatches = async () => {
      for (let start = 0; start < prioritizedImages.length && !cancelled; start += PRIORITY_BATCH_SIZE) {
        await Promise.all(
          prioritizedImages
            .slice(start, start + PRIORITY_BATCH_SIZE)
            .map((project) => preloadImage(project, "high")),
        );
      }

      for (let start = 0; start < remainingImages.length && !cancelled; start += PRELOAD_BATCH_SIZE) {
        await waitForIdle();
        if (cancelled) break;
        await Promise.all(
          remainingImages.slice(start, start + PRELOAD_BATCH_SIZE).map((project) => preloadImage(project)),
        );
      }
    };

    const startPreloading = () => {
      void preloadInBatches();
    };

    if ("IntersectionObserver" in window && sectionRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          startPreloading();
        },
        { rootMargin: "900px 0px" },
      );
      observer.observe(sectionRef.current);
      cancelIdle = () => observer.disconnect();
    } else {
      startPreloading();
    }

    return () => {
      cancelled = true;
      cancelIdle();
    };
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="section-shell scroll-mt-24">
      <Reveal>
        <p className="eyebrow">My Portfolio Gallery</p>
        <h2 className="mt-5 max-w-4xl font-display text-3xl font-bold leading-tight text-pearl sm:text-4xl xl:text-5xl">
          Visual work that sells the space before it is built.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-14 sm:gap-16">
        {projectGalleries.map((gallery, index) => (
          <ProjectGallery key={gallery.slug} gallery={gallery} index={index} />
        ))}
      </div>
    </section>
  );
}
