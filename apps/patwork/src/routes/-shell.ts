import type { RouteTransition } from "@repo/core";

export const routeTransitions: RouteTransition[] = [];

/** Incoming page travel time. The leaving page takes twice as long, so it exits at half the speed. */
const pageEnterDuration = 1.2;

/**
 * The incoming page rises over a pinned copy of the page being left.
 * The copy travels the same distance in twice the time, and a veil
 * darkens it while it is still on screen.
 */
export const pageRise: Omit<RouteTransition, "from" | "to"> = {
	clonePrevious: true,
	pinPrevious: true,
	duration: pageEnterDuration,
	ease: "power2.inOut",
	exit: {
		y: "-100vh",
		duration: pageEnterDuration * 3,
		ease: "sine.out"
	},
	exitOverlay: {
		opacity: 0.22,
		duration: pageEnterDuration,
		ease: "power2.out"
	},
	page: {
		from: { y: "100vh", autoAlpha: 1 },
		to: { y: 0, autoAlpha: 1 }
	}
};
