import { projectImageFiles } from "./projectImageFiles";

function publicProjectImage(folder, fileName) {
  return `${import.meta.env.BASE_URL}assets/projects/${folder}/${encodeURIComponent(fileName)}`;
}

function createImageProjects(imageFiles, software, folder) {
  return [...imageFiles]
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true, sensitivity: "base" }))
    .map((fileName, index) => ({
      id: `${software}-${index + 1}`,
      title: `${software} Project ${String(index + 1).padStart(2, "0")}`,
      image: publicProjectImage(folder, fileName),
    }));
}

export const projectGalleries = [
  {
    slug: "3ds-max",
    title: "3ds Max Projects",
    scrollDuration: 34,
    placeholderCount: 6,
    projects: createImageProjects(projectImageFiles.threeDsMax, "3ds Max", "3dsmax"),
  },
  {
    slug: "sketchup",
    title: "SketchUp Projects",
    scrollDuration: 39,
    placeholderCount: 6,
    projects: createImageProjects(projectImageFiles.sketchUp, "SketchUp", "sketchup"),
  },
  {
    slug: "d5-render",
    title: "D5 Render Projects",
    scrollDuration: 36,
    placeholderCount: 6,
    projects: createImageProjects(projectImageFiles.d5Render, "D5 Render", "d5-render"),
  },
];
