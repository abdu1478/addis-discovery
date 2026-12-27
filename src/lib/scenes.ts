import { useEffect, type RefObject } from "react";

export type SceneKit = typeof import("./gsap");
/** Builds a scene inside `root`. May return a clean-up. GSAP undoes its own animations by itself. */
export type SceneSetup = (
    kit: SceneKit,
    root: HTMLElement,
) => void | (() => void);

interface NetworkInformation {
    saveData?: boolean;
    effectiveType?: string;
}

/** Scenes are an extra: skip them for people who asked for less motion or less data, or have a very slow line. */
function wantsScenes(): boolean {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return false;
    const { connection } = navigator as Navigator & {
        connection?: NetworkInformation;
    };
    return !connection?.saveData && !/2g/.test(connection?.effectiveType ?? "");
}

/** Resolves once the page has loaded and the browser has a quiet moment. */
function pageIsIdle(): Promise<void> {
    return new Promise((resolve) => {
        const whenQuiet = () =>
            "requestIdleCallback" in window
                ? window.requestIdleCallback(() => resolve(), { timeout: 1500 })
                : setTimeout(resolve, 200);
        if (document.readyState === "complete") whenQuiet();
        else window.addEventListener("load", whenQuiet, { once: true });
    });
}

/** Runs a change that makes the page taller, without moving what the visitor is looking at. */
export function keepPlace(change: () => void): void {
    const page = document.documentElement;
    const inView =
        window.scrollY > 0
            ? document.elementFromPoint(
                  window.innerWidth / 2,
                  window.innerHeight / 2,
              )
            : null;
    const before = inView?.getBoundingClientRect().top ?? 0;
    page.style.overflowAnchor = "none";
    change();
    if (inView) {
        const moved = inView.getBoundingClientRect().top - before;
        window.scrollBy({ top: moved, behavior: "instant" });
    }
    requestAnimationFrame(() => page.style.removeProperty("overflow-anchor"));
}

let loading: Promise<SceneKit | null> | undefined;

/** Loads GSAP once, then turns on the `scenes:` styles. Null when scenes are not wanted or did not load. */
function loadScenes(): Promise<SceneKit | null> {
    loading ??= (async () => {
        if (!wantsScenes()) return null;
        try {
            await pageIsIdle();
            const kit = await import("./gsap");
            keepPlace(() =>
                document.documentElement.setAttribute("data-scenes", ""),
            );
            return kit;
        } catch {
            // The connection dropped. The page is complete without scenes, and the next page view tries again.
            loading = undefined;
            return null;
        }
    })();
    return loading;
}

/** Runs a scroll scene on `root`. Define `setup` outside the component, so it stays the same between renders. */
export function useScene(
    root: RefObject<HTMLElement | null>,
    setup: SceneSetup,
): void {
    useEffect(() => {
        let stop: (() => void) | undefined;
        let isGone = false;

        void loadScenes().then((kit) => {
            const element = root.current;
            if (!kit || !element || isGone) return;
            const context = kit.gsap.context(
                () => setup(kit, element),
                element,
            );
            stop = () => context.revert();
        });

        return () => {
            isGone = true;
            stop?.();
        };
    }, [root, setup]);
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = `(min-width: 64rem) and ${MOTION_OK}`;
export const PHONE = `(max-width: 63.99rem) and ${MOTION_OK}`;
