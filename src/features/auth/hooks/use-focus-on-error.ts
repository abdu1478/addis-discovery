import { useEffect, type RefObject } from "react";
import type { AuthFormState } from "../types";

/**
 * After a failed submit, moves keyboard and screen-reader focus to the first invalid field,
 * or to the error banner when the problem is not tied to a field.
 */
export function useFocusOnError(formRef: RefObject<HTMLFormElement | null>, state: AuthFormState) {
  useEffect(() => {
    if (state.status !== "error") return;
    const form = formRef.current;
    if (!form) return;

    const target =
      form.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      form.querySelector<HTMLElement>('[role="alert"]');
    target?.focus();
  }, [formRef, state]);
}
