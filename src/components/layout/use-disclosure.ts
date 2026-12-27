import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FocusEvent } from "react";

/**
 * Open/close behaviour for a header dropdown (the "disclosure" pattern from the WAI-ARIA guide).
 * Closes on: Escape (focus returns to the button), a tap or click outside, a page change,
 * and keyboard focus moving out of the menu.
 */
export function useDisclosure() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close when the page changes (link tap, back button). Adjusting state while rendering is the
  // React-recommended way to reset state on a change, and avoids an extra effect.
  const pathname = usePathname();
  const [previousPath, setPreviousPath] = useState(pathname);
  if (pathname !== previousPath) {
    setPreviousPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && event.target instanceof Node && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Only react when focus moves to a real element outside. Safari does not focus buttons on tap
  // (relatedTarget is null then), and closing in that case would swallow the tap.
  function onBlur(event: FocusEvent<HTMLElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && !event.currentTarget.contains(next)) setOpen(false);
  }

  return { open, toggle: () => setOpen((value) => !value), rootRef, triggerRef, onBlur };
}
