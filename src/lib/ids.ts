/** Heading id for a landing page section. Keeps `aria-labelledby` and the heading in sync. */
export function headingId(sectionId: string): string {
  return `${sectionId}-heading`;
}
