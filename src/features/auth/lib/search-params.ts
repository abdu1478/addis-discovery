import { safeRedirectPath } from "./redirect";

export type RawSearchParams = Record<string, string | string[] | undefined>;

export interface AuthPageProps {
  searchParams: Promise<RawSearchParams>;
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function readAuthParams(params: RawSearchParams) {
  return {
    next: safeRedirectPath(first(params.next)),
    notice: first(params.notice),
    error: first(params.error),
  };
}
