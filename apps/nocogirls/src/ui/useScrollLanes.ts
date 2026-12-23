import { useEffect, type RefObject } from "react";
import { useOptionalScroll } from "@repo/core";

/** Share of a lane's overflow that is already off screen at the left. */
const START_RATIO = 0.35;
/** Share of the overflow a lane travels while its section crosses the screen. */
const TRAVEL_RATIO = 0.06;

export type ScrollLane = {
	ref: RefObject<HTMLElement | null>;
	/** `1` drifts right while scrolling down, `-1` drifts left. */
	direction: 1 | -1;
};

/**
 * Moves horizontal lanes while their section crosses the screen. Sizes are
 * measured when they change; a scroll step only writes transforms.
 * `wrapRef` is kept as tall as the first lane.
 */
export function useScrollLanes({
	sectionRef,
	lanes,
	wrapRef,
	itemsKey
}: {
	sectionRef: RefObject<HTMLElement | null>;
	lanes: ScrollLane[];
	wrapRef?: RefObject<HTMLElement | null>;
	/** Changes when the lanes are filled with other items. */
	itemsKey: string;
}) {
	const scroll = useOptionalScroll();

	useEffect(() => {
		const section = sectionRef.current;
		const moving = lanes.flatMap(({ ref, direction }) =>
			ref.current
				? [{ element: ref.current, direction, overflow: 0 }]
				: []
		);
		if (!section || moving.length === 0) {
			return;
		}

		const motionQuery = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		);
		const viewport = scroll?.getViewport() ?? null;
		const position = () => viewport?.scrollTop ?? window.scrollY;
		let sectionTop = 0;
		let sectionHeight = 0;
		let screenHeight = 0;

		const apply = () => {
			const distance = screenHeight + sectionHeight;
			const progress =
				motionQuery.matches || distance === 0
					? 0.5
					: Math.min(
							1,
							Math.max(
								0,
								(screenHeight - (sectionTop - position())) /
									distance
							)
						);
			for (const lane of moving) {
				const x =
					lane.overflow *
					(lane.direction * progress * TRAVEL_RATIO - START_RATIO);
				lane.element.style.transform = `translate3d(${x}px, 0, 0)`;
			}
		};

		const measure = () => {
			const wrap = wrapRef?.current;
			const first = moving[0];
			if (wrap && first) {
				wrap.style.height = `${first.element.offsetHeight}px`;
			}
			const rect = section.getBoundingClientRect();
			sectionTop = rect.top + position();
			sectionHeight = rect.height;
			screenHeight = window.innerHeight;
			for (const lane of moving) {
				lane.overflow = Math.max(
					0,
					lane.element.scrollWidth - window.innerWidth
				);
			}
			apply();
		};

		measure();
		// `measure` can resize observed elements, so it must not run inside the
		// observer's own callback.
		let frame = 0;
		const observer = new ResizeObserver(() => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(measure);
		});
		observer.observe(section);
		moving.forEach((lane) => observer.observe(lane.element));
		// Content that grows above the section moves it without resizing it.
		if (viewport?.firstElementChild) {
			observer.observe(viewport.firstElementChild);
		}
		const unsubscribe = scroll?.subscribe(apply);
		if (!scroll) {
			window.addEventListener("scroll", apply, { passive: true });
		}
		window.addEventListener("resize", measure);
		motionQuery.addEventListener("change", apply);

		return () => {
			unsubscribe?.();
			observer.disconnect();
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", apply);
			window.removeEventListener("resize", measure);
			motionQuery.removeEventListener("change", apply);
		};
		// `lanes` is a new array on every render; its refs are stable.
	}, [itemsKey, scroll]);
}
