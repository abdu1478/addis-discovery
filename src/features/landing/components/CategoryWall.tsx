"use client";

import { useRef, type ReactNode } from "react";
import { MOTION_OK, useScene, type SceneSetup } from "@/lib/scenes";

const fillWithInk: SceneSetup = ({ gsap }, root) => {
    gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-ink]", {
            opacity: 0.22,
            stagger: 0.5,
            ease: "none",
            scrollTrigger: {
                trigger: root,
                start: "top 88%",
                end: "bottom 65%",
                scrub: 0.4,
            },
        });
    });
};

/** The names fill with ink one after another as they scroll up the screen. */
export function CategoryWall({ children }: { children: ReactNode }) {
    const root = useRef<HTMLUListElement>(null);

    useScene(root, fillWithInk);

    return (
        <ul
            ref={root}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-10 lg:gap-y-3"
        >
            {children}
        </ul>
    );
}
