import type { RouteTransition } from "@repo/core";

export const routeTransitions: RouteTransition[] = [];

/** Incoming page travel time. */
const pageEnterDuration = 1.2;
/** Leaving page travel time. Shorter than before so the exit clears sooner. */
const pageExitDuration = 1.8;

/**
 * The incoming page rises over a pinned copy of the page being left.
 * The copy travels half a viewport, and a veil darkens it while it
 * is still on screen.
 */
export const pageRise: Omit<RouteTransition, "from" | "to"> = {
	clonePrevious: true,
	pinPrevious: true,
	duration: pageEnterDuration,
	ease: "power2.inOut",
	exit: {
		y: "-50vh",
		duration: pageExitDuration,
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
