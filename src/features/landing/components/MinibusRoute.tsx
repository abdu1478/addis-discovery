"use client";

import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { Minibus } from "@/components/scene/Minibus";
import { eventsRoute } from "@/config/routes";
import { DESKTOP, PHONE, useScene, type SceneSetup } from "@/lib/scenes";
import type { Neighborhood } from "../types";

// The desktop road: three straights joined by two half circles, in a 1200 by 640 drawing.
const WIDTH = 1200;
const HEIGHT = 640;
const ROWS = [90, 300, 510] as const;
const RADIUS = 105;
const STOPS_X = [170, 430, 690, 950] as const;
const ROAD = `M-60 90 H1060 A${RADIUS} ${RADIUS} 0 0 1 1060 300 H140 A${RADIUS} ${RADIUS} 0 0 0 140 510 H1260`;

const TURN = Math.PI * RADIUS;
const ROW_STARTS = [0, 1120 + TURN, 1120 + TURN + 920 + TURN] as const;
const LENGTH = ROW_STARTS[2] + 1120;

/** Where stop number `index` sits, and how far along the road that is (0 to 1). */
function placeStop(index: number) {
    const row = Math.floor(index / 4) as 0 | 1 | 2;
    const column = index % 4;
    const x = STOPS_X[row === 1 ? 3 - column : column] ?? 0;
    const driven = row === 0 ? x + 60 : row === 1 ? 1060 - x : x - 140;
    return { x, y: ROWS[row], at: (ROW_STARTS[row] + driven) / LENGTH };
}

const drive: SceneSetup = ({ gsap }, root) => {
    const items = gsap.utils.toArray<HTMLElement>("[data-stop]", root);
    const reach = (progress: number, at: (index: number) => number) =>
        items.forEach((item, i) =>
            item.toggleAttribute("data-reached", progress >= at(i)),
        );
    const media = gsap.matchMedia();

    media.add(DESKTOP, () => {
        // Wait at the start of the road until the first scroll.
        gsap.set("[data-road-bus]", {
            motionPath: { path: ROAD, autoRotate: true, end: 0 },
        });
        reach(0, (i) => placeStop(i).at);
        const flip = gsap.utils.selector(root)("[data-flip]");
        gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
                trigger: root,
                start: "top 65%",
                end: "bottom 75%",
                scrub: 0.6,
            },
            onUpdate() {
                const progress = this.progress();
                reach(progress, (i) => placeStop(i).at);
                // On the way back the bus faces left. Mirror it so it is never upside down.
                const back =
                    progress > (1120 + TURN / 2) / LENGTH &&
                    progress < (1120 + TURN * 1.5 + 920) / LENGTH;
                gsap.set(flip, { scaleY: back ? -1 : 1 });
            },
        })
            .to(
                "[data-road-bus]",
                { motionPath: { path: ROAD, autoRotate: true } },
                0,
            )
            .fromTo(
                "[data-driven]",
                { strokeDashoffset: 1000 },
                { strokeDashoffset: 0 },
                0,
            );
        return () => reach(1, () => 0);
    });

    media.add(PHONE, () => {
        reach(0, () => 1);
        gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
                trigger: root,
                start: "top 60%",
                end: "bottom 60%",
                scrub: 0.4,
            },
            onUpdate() {
                reach(this.progress(), (i) => (i + 0.4) / items.length);
            },
        })
            .fromTo("[data-lane-bus]", { top: "0%" }, { top: "100%" }, 0)
            .fromTo("[data-lane]", { scaleY: 0 }, { scaleY: 1 }, 0);
        return () => reach(1, () => 0);
    });
};

/** A minibus drives through the neighborhoods as you scroll, and each stop lights up when it gets there. */
export function MinibusRoute({ stops }: { stops: readonly Neighborhood[] }) {
    const root = useRef<HTMLDivElement>(null);
    const places = stops.map((_, index) => placeStop(index));

    useScene(root, drive);

    return (
        <div ref={root} className="relative mt-10 lg:mt-14">
            <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                aria-hidden="true"
                focusable="false"
                className="hidden w-full overflow-visible lg:block"
            >
                <path
                    d={ROAD}
                    fill="none"
                    stroke="var(--color-ink-900)"
                    strokeWidth="58"
                />
                <path
                    d={ROAD}
                    fill="none"
                    stroke="#ffffff"
                    strokeOpacity="0.45"
                    strokeWidth="3"
                    strokeDasharray="22 20"
                />
                <path
                    data-driven
                    d={ROAD}
                    pathLength={1000}
                    fill="none"
                    stroke="var(--color-accent-400)"
                    strokeWidth="5"
                    strokeDasharray="1000"
                    strokeDashoffset="1000"
                />
            </svg>

            {/* The phone version of the road is a straight lane beside the list. */}
            <div
                aria-hidden="true"
                className="bg-ink-900 absolute inset-y-0 left-5 w-9 rounded-full lg:hidden"
            >
                <div
                    data-lane
                    className="bg-accent-400 absolute inset-y-3 left-1/2 w-1 origin-top -translate-x-1/2 rounded-full"
                />
                <svg
                    data-lane-bus
                    viewBox="0 0 200 104"
                    className="scenes:block absolute -left-4 hidden w-17 -translate-y-1/2 overflow-visible"
                >
                    <Minibus />
                </svg>
            </div>

            <ol role="list" className="lg:absolute lg:inset-0">
                {stops.map((area, index) => (
                    <li
                        key={area.slug}
                        data-stop
                        data-reached=""
                        style={
                            {
                                "--x": `${((places[index]?.x ?? 0) / WIDTH) * 100}%`,
                                "--y": `${((places[index]?.y ?? 0) / HEIGHT) * 100}%`,
                            } as CSSProperties
                        }
                        className="group pl-24 lg:absolute lg:top-(--y) lg:left-(--x) lg:pl-0"
                    >
                        <span
                            aria-hidden="true"
                            className="bg-ink-400 group-data-reached:bg-accent-400 absolute top-0 left-0 hidden size-5 -translate-1/2 rounded-full border-4 border-white transition-colors duration-300 lg:block"
                        />
                        <Link
                            href={eventsRoute.byArea(area.name)}
                            aria-label={`Events in ${area.name}`}
                            className="font-poster text-ink-500 group-data-reached:text-foreground hover:text-interactive! inline-flex min-h-14 items-center text-4xl transition-colors duration-300 lg:min-h-11 lg:-translate-x-1/2 lg:translate-y-10 lg:text-[2.6rem] lg:whitespace-nowrap"
                        >
                            {area.name}
                        </Link>
                    </li>
                ))}
            </ol>

            {/* Drawn last, so the bus passes over the stops. */}
            <svg
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                aria-hidden="true"
                focusable="false"
                className="scenes:lg:block pointer-events-none absolute inset-0 hidden size-full overflow-visible"
            >
                <g data-road-bus>
                    <g data-flip>
                        <g transform="translate(-75 -58) scale(0.75)">
                            <Minibus />
                        </g>
                    </g>
                </g>
            </svg>
        </div>
    );
}
