"use client";

import { useRef, type ReactNode } from "react";
import { driveMinibus } from "./minibus-motion";
import { cn } from "@/lib/cn";
import { MOTION_OK, useScene, type SceneSetup } from "@/lib/scenes";

interface CityScrollProps {
    children: ReactNode;
    className?: string;
    labelledBy: string;
}

const playEvening: SceneSetup = ({ gsap }, root) => {
    const media = gsap.matchMedia();

    media.add(MOTION_OK, () => {
        const bus = root.querySelector("[data-bus]");
        const drive = bus && driveMinibus(gsap, bus);
        const evening = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
            },
            onUpdate: () => drive?.(Number(gsap.getProperty(bus, "x"))),
        });

        evening
            .to(
                "[data-day-copy]",
                { y: -90, autoAlpha: 0, duration: 0.24 },
                0.06,
            )
            .to("[data-sun]", { attr: { cy: 690 }, duration: 0.55 }, 0)
            .to("[data-sun]", { fill: "#ff9a52", duration: 0.35 }, 0.08)
            .to("[data-sky=dusk]", { opacity: 1, duration: 0.3 }, 0.1)
            .to("[data-hills-far]", { fill: "#7a4fc4", duration: 0.3 }, 0.1)
            .to("[data-hills-near]", { fill: "#47307f", duration: 0.3 }, 0.1)
            .to("[data-back]", { fill: "#3f2a78", duration: 0.35 }, 0.12)
            .to("[data-front]", { fill: "#241a4d", duration: 0.35 }, 0.12)
            .to("[data-front-shade]", { fill: "#1b1340", duration: 0.35 }, 0.12)
            .to("[data-windows]", { opacity: 0.06, duration: 0.3 }, 0.12)
            .to("[data-viaduct]", { fill: "#4a3f78", duration: 0.35 }, 0.15)
            .to("[data-street]", { fill: "#110c26", duration: 0.35 }, 0.15)
            .to("[data-bloom-dark]", { fill: "#4a2f9e", duration: 0.35 }, 0.15)
            .to("[data-bloom-light]", { fill: "#7a5bd0", duration: 0.35 }, 0.15)
            .to("[data-sky=night]", { opacity: 1, duration: 0.25 }, 0.45)
            .to("[data-hills-far]", { fill: "#2c1c63", duration: 0.25 }, 0.45)
            .to("[data-hills-near]", { fill: "#1f1449", duration: 0.25 }, 0.45)
            .to("[data-back]", { fill: "#1d1444", duration: 0.25 }, 0.45)
            .to("[data-front]", { fill: "#150f33", duration: 0.25 }, 0.45)
            .to("[data-lights='0']", { opacity: 1, duration: 0.06 }, 0.36)
            .to("[data-lights='1']", { opacity: 1, duration: 0.06 }, 0.46)
            .to("[data-lights='2']", { opacity: 0.9, duration: 0.06 }, 0.56)
            .to("[data-tower-lines]", { opacity: 1, duration: 0.08 }, 0.5)
            .to("[data-beam]", { opacity: 0.6, duration: 0.06 }, 0.4)
            .to("[data-cabin]", { opacity: 1, duration: 0.06 }, 0.4)
            .to("[data-stars]", { opacity: 0.9, duration: 0.2 }, 0.55)
            .fromTo(
                "[data-night-copy]",
                { y: 70, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.2 },
                0.58,
            )
            .fromTo(
                "[data-bus]",
                { x: () => (window.innerWidth < 1024 ? 640 : 300), y: 762 },
                {
                    // Phones show a narrow slice of the city: keep the bus in it until night.
                    x: () => (window.innerWidth < 1024 ? 1000 : 1420),
                    duration: 1,
                },
                0,
            )
            .fromTo(
                "[data-train]",
                { x: () => (window.innerWidth < 1024 ? 900 : 1180) },
                { x: -260, duration: 1 },
                0,
            );
    });

    // The city leans a little towards the pointer: near layers move more than far ones.
    media.add(`(hover: hover) and (pointer: fine) and ${MOTION_OK}`, () => {
        const layers = gsap.utils
            .toArray<SVGGElement>("[data-depth]", root)
            .map((layer) => ({
                depth: Number(layer.dataset.depth),
                moveTo: gsap.quickTo(layer, "x", {
                    duration: 0.9,
                    ease: "power3",
                }),
            }));
        const onMove = (event: PointerEvent) => {
            const offset = event.clientX / window.innerWidth - 0.5;
            layers.forEach(({ depth, moveTo }) => moveTo(offset * depth * -44));
        };
        root.addEventListener("pointermove", onMove);
        return () => root.removeEventListener("pointermove", onMove);
    });
};

/**
 * Plays an evening in Addis Ababa as the page scrolls: the sun sets, the lights come on, the minibus drives past.
 * The section is taller than the screen and its content sticks, so nothing is pinned by script.
 */
export function CityScroll({
    children,
    className,
    labelledBy,
}: CityScrollProps) {
    const root = useRef<HTMLElement>(null);

    useScene(root, playEvening);

    return (
        <section
            ref={root}
            aria-labelledby={labelledBy}
            className={cn("scenes:h-[270svh] relative", className)}
        >
            <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden">
                {children}
            </div>
        </section>
    );
}
