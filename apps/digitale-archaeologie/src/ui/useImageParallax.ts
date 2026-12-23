import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Slides the wider `layer` inside its `frame` while the frame crosses the
 * viewport horizontally.
 */
export function useImageParallax(
	frameRef: RefObject<HTMLElement | null>,
	layerRef: RefObject<HTMLElement | null>
) {
	useEffect(() => {
		const frame = frameRef.current;
		const layer = layerRef.current;
		if (
			!frame ||
			!layer ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			return;
		}

		const setX = gsap.quickSetter(layer, "x", "px");
		let slack = 0;

		const measure = () => {
			slack = Math.max(0, layer.offsetWidth - frame.offsetWidth);
		};

		const tick = () => {
			const rect = frame.getBoundingClientRect();
			const view = window.innerWidth;
			const progress = gsap.utils.clamp(
				0,
				1,
				(view - rect.left) / (view + rect.width)
			);
			// The layer is wider than the clip. x = 0 keeps it flush left;
			// x = -slack parks the extra width on the left. Both cover the frame.
			setX(-progress * slack);
		};

		measure();
		tick();
		gsap.ticker.add(tick);

		const observer = new ResizeObserver(measure);
		observer.observe(frame);
		observer.observe(layer);

		return () => {
			observer.disconnect();
			gsap.ticker.remove(tick);
			gsap.set(layer, { clearProps: "transform" });
		};
	}, [frameRef, layerRef]);
}
