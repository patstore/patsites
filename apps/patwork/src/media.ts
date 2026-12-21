const MEDIA_SCREEN_FALLBACK = "840px";

/** `(max-width: …)` using the `--media-screen` token from global.scss. */
export function mediaScreenQuery() {
	let width = MEDIA_SCREEN_FALLBACK;
	if (typeof document !== "undefined") {
		const value = getComputedStyle(document.documentElement)
			.getPropertyValue("--media-screen")
			.trim();
		if (value) width = value;
	}
	return `(max-width: ${width})`;
}
