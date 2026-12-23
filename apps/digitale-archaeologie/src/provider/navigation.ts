import { useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { PAGE_TRANSITIONING_ATTR } from "@repo/core";

/** True while a page is sliding in. The site ignores further navigation until it lands. */
export function isPageTransitioning(): boolean {
	return document.querySelector(`[${PAGE_TRANSITIONING_ATTR}]`) !== null;
}

/** For `<Link onClick>`: a prevented click is not navigated by the router. */
export function holdWhileTransitioning(event: { preventDefault: () => void }) {
	if (isPageTransitioning()) {
		event.preventDefault();
	}
}

export function useSiteNavigate() {
	const navigate = useNavigate();

	return useCallback(
		(href: string) => {
			if (!isPageTransitioning()) {
				void navigate({ href });
			}
		},
		[navigate]
	);
}
