import { useLayoutEffect, useRef, type RefObject } from "react";
import type { TrackDirection } from "./types.ts";

const WHEEL_LINE_HEIGHT = 100 / 6;
const INERTIA_PX_PER_SEC = 16;
const INTRO_MS = 3000;
const INTRO_NAMES = new Set(["ui-track-intro-y", "ui-track-intro-x"]);

const savedOffsets = new Map<string, number>();

function scaledDelta(event: WheelEvent, raw: number): number {
	if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
		return raw * WHEEL_LINE_HEIGHT;
	}
	if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
		return raw * (event.deltaY ? window.innerHeight : window.innerWidth);
	}
	return raw;
}

function wheelDelta(event: WheelEvent, vertical: boolean): number {
	const raw = vertical
		? event.deltaY
		: Math.abs(event.deltaX) > Math.abs(event.deltaY)
			? event.deltaX
			: event.deltaY;
	return scaledDelta(event, raw);
}

function laneIntro(element: HTMLElement): Animation | null {
	for (const animation of element.getAnimations()) {
		if (!("animationName" in animation)) continue;
		const name = animation.animationName;
		if (typeof name === "string" && INTRO_NAMES.has(name)) return animation;
	}
	return null;
}

function isVisible(section: HTMLElement): boolean {
	const rect = section.getBoundingClientRect();
	return rect.bottom > 0 && rect.top < window.innerHeight;
}

function pageScroller(start: HTMLElement): HTMLElement | null {
	let node = start.parentElement;
	while (node) {
		const { overflowY } = getComputedStyle(node);
		if (overflowY === "auto" || overflowY === "scroll") return node;
		node = node.parentElement;
	}
	return null;
}

type UseTrackScrollArgs = {
	direction: TrackDirection;
	id: string;
	childCount: number;
	onIndexChange?: (index: number) => void;
	inertia?: boolean;
	animateIn?: boolean;
};

export function useTrackScroll({
	direction,
	id,
	childCount,
	onIndexChange,
	inertia = false,
	animateIn = false
}: UseTrackScrollArgs): {
	rootRef: RefObject<HTMLElement | null>;
	viewportRef: RefObject<HTMLDivElement | null>;
	trackRef: RefObject<HTMLDivElement | null>;
} {
	const rootRef = useRef<HTMLElement>(null);
	const viewportRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLDivElement>(null);
	const onIndexChangeRef = useRef(onIndexChange);
	onIndexChangeRef.current = onIndexChange;

	useLayoutEffect(() => {
		const section = rootRef.current;
		const viewport = viewportRef.current;
		const track = trackRef.current;
		if (!section || !viewport || !track || childCount === 0) return;

		const vertical = direction === "vertical";
		const storeKey = `${id}:${direction}`;
		const saved = savedOffsets.get(storeKey);
		let cancelled = false;
		let lock = false;
		let tracking = false;
		let moved = 0;
		let current = saved ?? 0;
		let target = current;
		let anchor = saved == null ? 0 : -1;
		let written = -1;
		let index = -1;
		const scroller = pageScroller(section);
		let lastPage = scroller?.scrollTop ?? 0;
		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		let drag: {
			id: number;
			x: number;
			y: number;
			scroll: number;
			overRow: boolean;
		} | null = null;
		let lastTime = 0;
		let introPending = animateIn && !reduceMotion;
		let drift = inertia && !introPending && !reduceMotion;
		let introTimer = 0;

		const read = () =>
			vertical ? viewport.scrollTop : viewport.scrollLeft;
		const write = (value: number) => {
			if (vertical) viewport.scrollTop = value;
			else viewport.scrollLeft = value;
		};
		const maxScroll = () =>
			vertical
				? Math.max(0, viewport.scrollHeight - viewport.clientHeight)
				: Math.max(0, viewport.scrollWidth - viewport.clientWidth);
		const clamp = (value: number) =>
			Math.min(maxScroll(), Math.max(0, value));

		const updateFocus = () => {
			const cards = track.children;
			if (cards.length === 0) return;
			let shiftX = 0;
			let shiftY = 0;
			if (introPending) {
				const transform = getComputedStyle(track).transform;
				if (transform && transform !== "none") {
					const matrix = new DOMMatrix(transform);
					shiftX = matrix.m41;
					shiftY = matrix.m42;
				}
			}
			const axisSize = vertical ? window.innerHeight : window.innerWidth;
			const axisCenter = axisSize / 2;
			const band = axisSize * 0.25;
			let best = 0;
			let bestDist = Infinity;
			for (let i = 0; i < cards.length; i++) {
				const card = cards[i] as HTMLElement;
				const rect = card.getBoundingClientRect();
				const cardCenter = vertical
					? rect.top - shiftY + rect.height / 2
					: rect.left - shiftX + rect.width / 2;
				const dist = Math.abs(cardCenter - axisCenter);
				const focus = Math.max(0, 1 - dist / band);
				card.style.setProperty("--track-focus", focus.toFixed(3));
				card.style.setProperty("--copy-opacity", focus.toFixed(3));
				if (dist < bestDist) {
					bestDist = dist;
					best = i;
				}
			}
			if (best !== index) {
				index = best;
				onIndexChangeRef.current?.(best);
			}
		};

		const centerPadding = () => {
			const card = track.children[0] as HTMLElement | undefined;
			if (!card) return;
			const bounds = viewport.getBoundingClientRect();
			if (vertical) {
				const focal = window.innerHeight / 2 - bounds.top;
				const padStart = Math.max(0, focal - card.offsetHeight / 2);
				const padEnd = Math.max(
					0,
					viewport.clientHeight - focal - card.offsetHeight / 2
				);
				track.style.paddingTop = `${padStart}px`;
				track.style.paddingBottom = `${padEnd}px`;
				track.style.paddingLeft = "0px";
				track.style.paddingRight = "0px";
				return;
			}
			const focal = window.innerWidth / 2 - bounds.left;
			const padStart = Math.max(0, focal - card.offsetWidth / 2);
			const padEnd = Math.max(
				0,
				viewport.clientWidth - focal - card.offsetWidth / 2
			);
			track.style.paddingLeft = `${padStart}px`;
			track.style.paddingRight = `${padEnd}px`;
			track.style.paddingTop = "0px";
			track.style.paddingBottom = "0px";
		};

		const remember = () => {
			savedOffsets.set(storeKey, current);
		};

		const render = () => {
			target = clamp(target);
			current = clamp(current);
			remember();
			if (Math.abs(read() - current) >= 0.4) {
				written = current;
				lock = true;
				write(current);
				lock = false;
			}
			updateFocus();
		};

		const finishIntro = (fromUser: boolean) => {
			if (!introPending || cancelled) return;
			introPending = false;
			window.clearTimeout(introTimer);
			track.style.animation = "none";
			track.style.transform = "none";
			if (!fromUser && inertia && !reduceMotion) drift = true;
			updateFocus();
		};

		const takeControl = () => {
			finishIntro(true);
			drift = false;
		};

		const onIntroEnd = (event: AnimationEvent) => {
			if (event.target !== track) return;
			if (!INTRO_NAMES.has(event.animationName)) return;
			finishIntro(false);
		};

		const tick = (deltaTime: number) => {
			if (cancelled || drag || reduceMotion) return;
			if (drift && !introPending && isVisible(section)) {
				const limit = maxScroll();
				if (target < limit) {
					target +=
						(INERTIA_PX_PER_SEC * Math.min(deltaTime, 48)) / 1000;
				}
			}
			target = clamp(target);
			const diff = target - current;
			if (Math.abs(diff) < 0.2) {
				if (diff === 0) return;
				current = target;
			} else {
				const frame = Math.min(deltaTime, 48);
				const amount = 1 - Math.pow(0.88, frame / 16.67);
				current += diff * amount;
			}
			render();
		};

		const sync = () => {
			if (cancelled) return;
			centerPadding();
			if (anchor >= 0 && Math.abs(current - anchor) < 1.5) {
				current = 0;
				target = 0;
			}
			anchor = 0;
			current = clamp(current);
			target = clamp(target);
			remember();
			written = current;
			lock = true;
			write(current);
			lock = false;
			updateFocus();
		};

		const pageCanScroll = (delta: number) => {
			if (!scroller) return false;
			const top = scroller.scrollTop;
			const limit = Math.max(
				0,
				scroller.scrollHeight - scroller.clientHeight
			);
			if (delta > 0) return top < limit - 1;
			if (delta < 0) return top > 1;
			return false;
		};

		const onWheel = (event: WheelEvent) => {
			if (
				event.target instanceof HTMLElement &&
				event.target.closest(
					"input, textarea, select, [contenteditable='true']"
				)
			) {
				return;
			}
			if (!isVisible(section)) return;

			const delta = wheelDelta(event, vertical);
			if (!delta) return;

			const overRow = viewport.contains(event.target as Node);
			const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
			const limit = maxScroll();
			const atStart = current <= 1 && target <= 1;
			const atEnd = current >= limit - 1 && target >= limit - 1;
			if (vertical) {
				if (horizontal) return;
				if (!overRow && pageCanScroll(delta)) return;
			} else if (!overRow && !horizontal && pageCanScroll(delta)) return;
			if ((delta < 0 && atStart) || (delta > 0 && atEnd)) {
				if (pageCanScroll(delta)) return;
			}

			if (event.cancelable) event.preventDefault();
			event.stopPropagation();
			takeControl();
			if (reduceMotion) {
				current = clamp(current + delta);
				target = current;
				render();
				return;
			}
			target += delta;
		};

		const onPageScroll = () => {
			if (!scroller) return;
			const next = scroller.scrollTop;
			const delta = next - lastPage;
			lastPage = next;
			if (!delta || !isVisible(section)) return;
			current = clamp(current + delta);
			target = clamp(target + delta);
			render();
		};

		const onNativeScroll = () => {
			if (lock) return;
			const pos = read();
			if (Math.abs(pos - written) < 1) return;
			takeControl();
			current = pos;
			target = current;
			remember();
			updateFocus();
		};

		const onPointerDown = (event: PointerEvent) => {
			const overRow = viewport.contains(event.target as Node);
			if (event.pointerType === "mouse") {
				if (!overRow) return;
				tracking = true;
				moved = 0;
				return;
			}
			target = current;
			drag = {
				id: event.pointerId,
				x: event.clientX,
				y: event.clientY,
				scroll: current,
				overRow
			};
			tracking = overRow;
			moved = 0;
		};

		const onPointerMove = (event: PointerEvent) => {
			if (tracking && event.pointerType === "mouse") {
				moved += Math.abs(event.movementX) + Math.abs(event.movementY);
			}
			if (!drag || drag.id !== event.pointerId || !isVisible(section)) {
				return;
			}
			const dx = event.clientX - drag.x;
			const dy = event.clientY - drag.y;
			const mostlyHorizontal = Math.abs(dx) > Math.abs(dy);
			if (vertical) {
				const mostlyVertical = !mostlyHorizontal;
				if (drag.overRow && mostlyVertical) return;
				if (!mostlyVertical || pageCanScroll(-dy)) return;
				if (event.cancelable) event.preventDefault();
				takeControl();
				moved = Math.abs(dx) + Math.abs(dy);
				current = drag.scroll - dy;
				target = current;
				render();
				return;
			}
			if (drag.overRow && mostlyHorizontal) return;
			if (!mostlyHorizontal && pageCanScroll(-dy)) return;
			if (event.cancelable) event.preventDefault();
			takeControl();
			moved = Math.abs(dx) + Math.abs(dy);
			current = drag.scroll + (mostlyHorizontal ? -dx : -dy);
			target = current;
			render();
		};

		const onPointerUp = () => {
			tracking = false;
			drag = null;
		};

		const onClick = (event: MouseEvent) => {
			if (moved < 8) return;
			event.preventDefault();
			event.stopPropagation();
			moved = 0;
		};

		let frame = 0;
		const onFrame = (time: number) => {
			const delta = lastTime === 0 ? 16.67 : time - lastTime;
			lastTime = time;
			tick(delta);
			frame = requestAnimationFrame(onFrame);
		};

		sync();

		if (introPending) {
			const introAnim = laneIntro(track);
			if (introAnim?.playState === "finished") {
				finishIntro(false);
			} else {
				track.addEventListener("animationend", onIntroEnd);
				introTimer = window.setTimeout(
					() => finishIntro(false),
					INTRO_MS + 250
				);
			}
		}

		const observer = new ResizeObserver(sync);
		observer.observe(viewport);
		observer.observe(track);

		frame = requestAnimationFrame(onFrame);
		window.addEventListener("wheel", onWheel, {
			passive: false,
			capture: true
		});
		scroller?.addEventListener("scroll", onPageScroll, { passive: true });
		viewport.addEventListener("scroll", onNativeScroll, { passive: true });
		window.addEventListener("pointerdown", onPointerDown);
		window.addEventListener("pointermove", onPointerMove);
		window.addEventListener("pointerup", onPointerUp);
		window.addEventListener("pointercancel", onPointerUp);
		viewport.addEventListener("click", onClick, true);

		return () => {
			cancelled = true;
			remember();
			window.clearTimeout(introTimer);
			track.removeEventListener("animationend", onIntroEnd);
			track.style.animation = "";
			track.style.transform = "";
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("wheel", onWheel, { capture: true });
			scroller?.removeEventListener("scroll", onPageScroll);
			viewport.removeEventListener("scroll", onNativeScroll);
			window.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("pointercancel", onPointerUp);
			viewport.removeEventListener("click", onClick, true);
		};
	}, [animateIn, childCount, direction, id, inertia]);

	return { rootRef, viewportRef, trackRef };
}
