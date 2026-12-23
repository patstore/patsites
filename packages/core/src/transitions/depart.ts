import gsap from "gsap";
import { prefersReducedMotion } from "../gsap.ts";

export type DepartureRect = {
	top: number;
	left: number;
	width: number;
	height: number;
};

export type DepartureOptions = {
	/** Element the image leaves from. It is hidden while the copy travels. */
	source: HTMLElement;
	/** Where the image lands, in viewport coordinates. */
	target: (frame: {
		from: DOMRect;
		image: HTMLImageElement;
	}) => DepartureRect;
	/** Changes the route. Runs once the image has arrived. */
	navigate: () => void;
	duration?: number;
	ease?: string;
	/** Seconds the copy stays over the next page before it fades. */
	handoffDelay?: number;
	fadeDuration?: number;
	zIndex?: number;
};

/** The sharpest image in `source`: progressive loaders stack a thumbnail first. */
function sourceImage(source: HTMLElement): HTMLImageElement | null {
	const images = [...source.querySelectorAll("img")].filter(
		(image) => image.complete && image.naturalHeight > 0
	);
	return images.sort((a, b) => b.naturalWidth - a.naturalWidth)[0] ?? null;
}

/**
 * Exit-first shared element: the image moves to where the next page will show
 * it, then the route changes underneath a still picture and the copy fades out.
 * Give the destination an `instant` route transition so it is not animated twice.
 *
 * The copy is `position: fixed` on `<body>`, so it survives the route change
 * that unmounts `source`.
 */
export function departWithElement({
	source,
	target,
	navigate,
	duration = 1.2,
	ease = "power3.inOut",
	handoffDelay = 0.3,
	fadeDuration = 0.3,
	zIndex = 40
}: DepartureOptions): void {
	const image = sourceImage(source);
	if (prefersReducedMotion() || !image) {
		navigate();
		return;
	}

	const from = source.getBoundingClientRect();
	const to = target({ from, image });

	const clone = document.createElement("div");
	clone.setAttribute("aria-hidden", "true");
	clone.dataset.departure = "";
	Object.assign(clone.style, {
		position: "fixed",
		left: `${from.left}px`,
		top: `${from.top}px`,
		width: `${from.width}px`,
		height: `${from.height}px`,
		overflow: "hidden",
		zIndex: String(zIndex),
		pointerEvents: "none",
		willChange: "width, left, height"
	});

	const cloneImage = document.createElement("img");
	cloneImage.src = image.currentSrc || image.src;
	cloneImage.alt = "";
	Object.assign(cloneImage.style, {
		display: "block",
		width: "100%",
		height: "100%",
		objectFit: "cover"
	});

	clone.appendChild(cloneImage);
	document.body.appendChild(clone);
	gsap.set(source, { autoAlpha: 0 });

	gsap.timeline()
		.to(clone, {
			left: to.left,
			top: to.top,
			width: to.width,
			height: to.height,
			duration,
			ease
		})
		.add(navigate)
		.to(clone, {
			autoAlpha: 0,
			duration: fadeDuration,
			delay: handoffDelay,
			onComplete: () => {
				clone.remove();
				// Only matters when the route change was refused and the
				// source is still mounted.
				gsap.set(source, { clearProps: "opacity,visibility" });
			}
		});
}
