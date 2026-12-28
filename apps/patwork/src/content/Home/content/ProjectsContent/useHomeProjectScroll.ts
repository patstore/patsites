import { useEffect, useRef } from "react";
import { subscribeProjectStep } from "../../projectStep";

const COOLDOWN = 680;
const THRESHOLD = 48;

function wheelIgnored(target: EventTarget | null) {
	if (!(target instanceof Element)) return false;
	if (target.closest("input, textarea, select, [contenteditable='true']")) {
		return true;
	}
	return Boolean(document.querySelector(".head-navigation-mobile--open"));
}

function wheelDistance(event: WheelEvent) {
	let delta = event.deltaY;
	if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
	if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
		delta *= window.innerHeight;
	}
	return delta;
}

/**
 * The home page itself does not scroll. Wheel, arrow keys, and the
 * scroll indicator step the project slider instead.
 */
export function useHomeProjectScroll(
	onStep: (direction: 1 | -1) => boolean,
	setUserHasScrolled: (userHasScrolled: boolean) => void
) {
	const onStepRef = useRef(onStep);
	onStepRef.current = onStep;

	useEffect(() => {
		let accumulated = 0;
		let coolUntil = 0;

		const tryStep = (direction: 1 | -1) => {
			const now = performance.now();
			if (now < coolUntil) return;
			const moved = onStepRef.current(direction);
			if (moved) coolUntil = now + COOLDOWN;
			setUserHasScrolled(true);
		};

		const onWheel = (event: WheelEvent) => {
			if (wheelIgnored(event.target)) return;
			if (event.cancelable) event.preventDefault();
			event.stopPropagation();
			const now = performance.now();
			if (now < coolUntil) {
				accumulated = 0;
				return;
			}
			const delta = wheelDistance(event);
			if (!delta) return;
			accumulated += delta;
			if (Math.abs(accumulated) < THRESHOLD) return;
			const direction = accumulated > 0 ? 1 : -1;
			accumulated = 0;
			tryStep(direction);
		};

		const onKey = (event: KeyboardEvent) => {
			if (event.repeat || wheelIgnored(event.target)) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			let direction: 1 | -1 | null = null;
			if (event.key === "ArrowDown" || event.key === "ArrowRight") {
				direction = 1;
			}
			if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
				direction = -1;
			}
			if (!direction) return;
			event.preventDefault();
			tryStep(direction);
		};

		window.addEventListener("wheel", onWheel, {
			passive: false,
			capture: true
		});
		window.addEventListener("keydown", onKey);
		const unsubscribe = subscribeProjectStep(tryStep);

		return () => {
			window.removeEventListener("wheel", onWheel, { capture: true });
			window.removeEventListener("keydown", onKey);
			unsubscribe();
		};
	}, []);
}
