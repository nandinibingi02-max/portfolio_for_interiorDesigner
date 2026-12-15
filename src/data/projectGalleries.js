const threeDsMaxImages = import.meta.glob(
  "../../3ds_max/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?url" },
);
const sketchUpImages = import.meta.glob(
  "../../sketchup/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?url" },
);
const d5RenderImages = import.meta.glob(
  "../../d5_designs/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default", query: "?url" },
);

function createImageProjects(imageAssets, software) {
  return Object.entries(imageAssets)
    .sort(([left], [right]) => left.localeCompare(right, undefined, { numeric: true, sensitivity: "base" }))
    .map(([, image], index) => ({
      id: `${software}-${index + 1}`,
      title: `${software} Project ${String(index + 1).padStart(2, "0")}`,
      image,
    }));
}

export const projectGalleries = [
  {
    slug: "3ds-max",
    title: "3ds Max Projects",
    scrollDuration: 34,
    placeholderCount: 6,
    projects: createImageProjects(threeDsMaxImages, "3ds Max"),
  },
  {
    slug: "sketchup",
    title: "SketchUp Projects",
    scrollDuration: 39,
    placeholderCount: 6,
    projects: createImageProjects(sketchUpImages, "SketchUp"),
  },
  {
    slug: "d5-render",
    title: "D5 Render Projects",
    scrollDuration: 36,
    placeholderCount: 6,
    projects: createImageProjects(d5RenderImages, "D5 Render"),
  },
];
