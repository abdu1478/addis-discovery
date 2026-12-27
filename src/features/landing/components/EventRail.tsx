"use client";

import { useRef, type ReactNode } from "react";
import { DESKTOP, keepPlace, useScene, type SceneSetup } from "@/lib/scenes";

interface EventRailProps {
    heading: ReactNode;
    /** The posters, as <li> elements. */
    children: ReactNode;
}

const pullTheLine: SceneSetup = ({ gsap, ScrollTrigger }, root) => {
    gsap.matchMedia().add(DESKTOP, () => {
        const view = root.querySelector<HTMLElement>("[data-view]");
        const line = root.querySelector<HTMLElement>("[data-line]");
        if (!view || !line) return;

        const distance = () => Math.max(0, line.scrollWidth - view.clientWidth);
        // One pixel of page for each pixel of line, so the rail moves at the speed of the scroll.
        const setHeight = () => {
            root.style.height = `${view.offsetHeight + distance()}px`;
        };
        keepPlace(setHeight);
        ScrollTrigger.addEventListener("refreshInit", setHeight);

        const posters = gsap.utils.toArray<HTMLElement>("[data-poster]", line);
        const swing = posters.map((poster) =>
            gsap.quickTo(poster, "rotation", {
                duration: 0.9,
                ease: "elastic.out(1, 0.45)",
            }),
        );
        const settle = gsap
            .delayedCall(0.12, () => swing.forEach((to) => to(0)))
            .pause();

        const slide = gsap.to(line, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.4,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    const angle = gsap.utils.clamp(
                        -7,
                        7,
                        self.getVelocity() / 260,
                    );
                    swing.forEach((to, i) => to(angle * (i % 2 ? 1 : 0.7)));
                    settle.restart(true);
                },
            },
        });

        // Tabbing to a poster that is off screen: scroll the page to it instead of the hidden row.
        const onFocus = (event: FocusEvent) => {
            const poster = (event.target as HTMLElement).closest<HTMLElement>(
                "[data-poster]",
            );
            if (!poster) return;
            view.scrollLeft = 0;
            const left =
                poster.getBoundingClientRect().left -
                line.getBoundingClientRect().left;
            const start = slide.scrollTrigger?.start ?? 0;
            window.scrollTo({
                top: start + gsap.utils.clamp(0, distance(), left - 80),
            });
        };
        line.addEventListener("focusin", onFocus);
        // The rail arrives after the page, and changed its height: measure the scenes below it again.
        ScrollTrigger.refresh();

        return () => {
            ScrollTrigger.removeEventListener("refreshInit", setHeight);
            line.removeEventListener("focusin", onFocus);
            settle.kill();
            root.style.height = "";
        };
    });
};

/**
 * Posters pegged to a line. On desktop, scrolling down pulls the line sideways and the posters swing with the speed.
 * On phones, and without motion, it is an ordinary row to swipe.
 */
export function EventRail({ heading, children }: EventRailProps) {
    const root = useRef<HTMLDivElement>(null);

    useScene(root, pullTheLine);

    return (
        <div ref={root}>
            <div
                data-view
                className="scenes:lg:sticky scenes:lg:top-0 scenes:lg:h-svh scenes:lg:min-h-[44rem] scenes:lg:overflow-hidden scenes:lg:pt-28 flex flex-col overflow-x-auto overscroll-x-contain py-16"
            >
                <div className="sticky left-0 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
                    {heading}
                </div>
                <ul
                    data-line
                    className="relative mt-10 flex w-max items-start gap-6 px-5 pt-7 pb-6 before:absolute before:inset-x-0 before:top-3 before:h-0.5 before:bg-white/50 sm:px-8 lg:gap-9 lg:px-10"
                >
                    {children}
                </ul>
            </div>
        </div>
    );
}
