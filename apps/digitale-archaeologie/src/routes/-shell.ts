import { localizePath, type RouteTransition } from "@repo/core";
import { siteLocalization } from "@provider";

/**
 * The new page slides in from the right over the old one, which drifts left
 * and dims under a stationary veil.
 */
export const pageSlide: Omit<RouteTransition, "from" | "to"> = {
	clonePrevious: true,
	duration: 1.2,
	ease: "power2.inOut",
	exit: { x: -300, autoAlpha: 0.8 },
	exitOverlay: {
		color: "#000",
		opacity: 0.5,
		delay: 0.2,
		placement: "container"
	},
	page: {
		from: { x: "100vw", autoAlpha: 0.8 },
		to: { x: 0, autoAlpha: 1 }
	}
};

/**
 * Project pages swap without a slide: the thumbnail has already travelled
 * there (see `ProjectLink`).
 */
export const routeTransitions: RouteTransition[] =
	siteLocalization.languages.map((language) => ({
		from: "*",
		to: `${localizePath("/projekte", language, siteLocalization)}/*`,
		instant: true
	}));
