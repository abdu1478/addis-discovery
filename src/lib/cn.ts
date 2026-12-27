type ClassValue = string | false | null | undefined;

/** Joins class names and skips falsy values. Callers are responsible for not passing conflicting utilities. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
