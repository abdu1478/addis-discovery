import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// The one place GSAP is set up. Only src/lib/scenes.ts imports it, and only when a scene will run,
// so it is never part of the first download.
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);
// Phone browsers resize the page when the address bar hides. Do not re-measure for that.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
