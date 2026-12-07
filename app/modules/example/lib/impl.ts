const MAX_SLUG_LENGTH = 60;

export function slugify(title: string): string {
  const slug = title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return truncateAtWordBoundary(slug);
}

function truncateAtWordBoundary(slug: string): string {
  if (slug.length <= MAX_SLUG_LENGTH) return slug;
  const lastBreak = slug.lastIndexOf("-", MAX_SLUG_LENGTH);
  if (lastBreak === -1) return slug.slice(0, MAX_SLUG_LENGTH);
  return slug.slice(0, lastBreak);
}
