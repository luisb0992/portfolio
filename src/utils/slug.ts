export const slugify = (value: string): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** Slug estable entre idiomas (usa el nombre de la imagen). */
export const projectSlug = (image: string, year?: string): string => {
  const base = slugify(image.replace(/\.[^.]+$/, ""));
  return year ? `${base}-${year}` : base;
};
