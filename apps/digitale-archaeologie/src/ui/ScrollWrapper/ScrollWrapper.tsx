import { useEffect, type ReactNode } from "react";
import {
	SmoothScroll,
	useOptionalScroll,
	type SmoothScrollProps
} from "@repo/core";
import styles from "./ScrollWrapper.module.scss";

/** Module constant: a new object would rebuild Lenis on every render. */
const scrollOptions: SmoothScrollProps["options"] = {
	duration: 1.8,
	wheelMultiplier: 0.65,
	touchMultiplier: 0.85
};

/** Arrow, page, Home and End keys move the row. */
function KeyboardScroll() {
	const scroll = useOptionalScroll();

	useEffect(() => {
		if (!scroll) {
			return;
		}
		const onKeyDown = (event: KeyboardEvent) => {
			const viewport = scroll.getViewport();
			if (!viewport) {
				return;
			}
			const step = viewport.clientWidth * 0.85;
			const { scroll: current, limit } = scroll.getSnapshot();
			const targets: Record<string, number> = {
				ArrowRight: current + step,
				ArrowDown: current + step,
				PageDown: current + step,
				ArrowLeft: current - step,
				ArrowUp: current - step,
				PageUp: current - step,
				Home: 0,
				End: limit
			};
			const target = targets[event.key];
			if (target !== undefined) {
				event.preventDefault();
				scroll.scrollTo(target);
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [scroll]);

	return null;
}

/** A horizontal panel row. A vertical wheel moves it sideways. */
export function ScrollWrapper({
	children,
	orientation = "horizontal"
}: {
	children: ReactNode;
	orientation?: "horizontal" | "vertical";
}) {
	return (
		<SmoothScroll
			orientation={orientation}
			options={scrollOptions}
			className={styles.wrapper}
			style={{ height: "100%", whiteSpace: "normal" }}
		>
			<KeyboardScroll />
			{children}
		</SmoothScroll>
	);
}
