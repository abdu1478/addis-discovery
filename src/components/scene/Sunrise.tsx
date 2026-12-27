"use client";

import { useRef } from "react";
import { MOTION_OK, useScene, type SceneSetup } from "@/lib/scenes";
import { AddisSkyline } from "./AddisSkyline";

const playSunrise: SceneSetup = ({ gsap }, root) => {
    gsap.matchMedia().add(MOTION_OK, () => {
        gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
                trigger: root,
                start: "top 75%",
                end: "bottom bottom",
                scrub: 0.6,
            },
        })
            .fromTo(
                "[data-sun]",
                { attr: { cy: 700 } },
                { attr: { cy: 400 } },
                0,
            )
            .fromTo("[data-bus]", { x: 500, y: 762 }, { x: 1000 }, 0)
            .fromTo("[data-train]", { x: 200 }, { x: 900 }, 0);
    });
};

/** The same city the next morning: the sun comes up as the end of the page scrolls into view. */
export function Sunrise() {
    const root = useRef<HTMLDivElement>(null);

    useScene(root, playSunrise);

    return (
        <div
            ref={root}
            aria-hidden="true"
            className="from-primary-200 to-accent-200 absolute inset-0 bg-linear-to-b via-[#ffd9c7]"
        >
            <AddisSkyline id="sunrise" />
        </div>
    );
}
