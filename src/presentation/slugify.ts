// Apresentação (URL helper; no direct equivalent in Iteration 3): makes compact, accent-free URL segments from a Venue name or listing title.
export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}
