import type { SceneKit } from "@/lib/scenes";

const WHEEL_RADIUS = 16;
const MAX_LEAN = 2; // degrees

/**
 * Makes the minibus inside `root` look driven: the wheels turn with the distance covered, and the body leans
 * back while it moves, then settles. Call the result with the distance so far, in the minibus's own units.
 */
export function driveMinibus(gsap: SceneKit["gsap"], root: Element) {
    const find = gsap.utils.selector(root);
    const lean = gsap.quickTo(find("[data-body]"), "rotation", {
        duration: 0.5,
        ease: "power2.out",
    });
    gsap.set(find("[data-body]"), { svgOrigin: "46 84" }); // the back axle
    gsap.set(find("[data-wheel]"), { svgOrigin: "0 0" });
    const settle = gsap.delayedCall(0.12, () => lean(0)).pause();
    let last: number | undefined;

    return (distance: number) => {
        const moved = distance - (last ?? distance);
        last = distance;
        gsap.set(find("[data-wheel]"), {
            rotation: (distance / WHEEL_RADIUS) * (180 / Math.PI),
        });
        lean(gsap.utils.clamp(-MAX_LEAN, MAX_LEAN, moved * -0.15));
        settle.restart(true);
    };
}
