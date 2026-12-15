import { useEffect } from "react";
import { projectGalleries } from "../data/projectGalleries";
import ProjectGallery from "./ProjectGallery";
import Reveal from "./Reveal";

const preloadPromises = new Map();

function preloadImage(project) {
  if (preloadPromises.has(project.image)) return preloadPromises.get(project.image);

  const image = new Image();
  image.decoding = "async";
  image.fetchPriority = "low";
  image.src = project.image;
  const result = image.decode().catch((error) => {
    console.error(`Unable to preload ${project.title}: ${project.image}`, error);
    return false;
  });
  preloadPromises.set(project.image, result);
  return result;
}

export default function Projects() {
  useEffect(() => {
    let cancelled = false;
    const galleryProjects = projectGalleries.map((gallery) => gallery.projects);
    const images = [];
    for (let index = 0; ; index += 1) {
      let foundImage = false;
      galleryProjects.forEach((projects) => {
        if (!projects[index]) return;
        images.push(projects[index]);
        foundImage = true;
      });
      if (!foundImage) break;
    }

    const preloadInBatches = async () => {
      for (let start = 0; start < images.length && !cancelled; start += 2) {
        await Promise.all(images.slice(start, start + 2).map(preloadImage));
      }
    };

    void preloadInBatches();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects" className="section-shell scroll-mt-24">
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
