import {
	useCallback,
	useEffect,
	useRef,
	useState,
	type ComponentPropsWithoutRef
} from "react";

type Edges = { left: boolean; right: boolean };

/**
 * Sticky, horizontally scrolling row for the on-site filters of a page.
 * Blurs the edge on every side the row can still be scrolled to.
 */
export function FilterBar({
	children,
	className,
	...rest
}: ComponentPropsWithoutRef<"div">) {
	const scrollerRef = useRef<HTMLDivElement>(null);
	const [edges, setEdges] = useState<Edges>({ left: false, right: false });

	const update = useCallback(() => {
		const scroller = scrollerRef.current;
		if (!scroller) {
			return;
		}
		const next = {
			left: scroller.scrollLeft > 1,
			right:
				scroller.scrollLeft + scroller.clientWidth <
				scroller.scrollWidth - 1
		};
		setEdges((current) =>
			current.left === next.left && current.right === next.right
				? current
				: next
		);
	}, []);

	useEffect(() => {
		const scroller = scrollerRef.current;
		if (!scroller) {
			return;
		}
		update();
		const observer = new ResizeObserver(update);
		observer.observe(scroller);
		for (const child of Array.from(scroller.children)) {
			observer.observe(child);
		}
		return () => observer.disconnect();
	}, [children, update]);

	return (
		<div
			className="filters_bar"
			data-fade-left={edges.left || undefined}
			data-fade-right={edges.right || undefined}
		>
			<div
				{...rest}
				ref={scrollerRef}
				className={"filters" + (className ? " " + className : "")}
				onScroll={update}
			>
				{children}
			</div>
		</div>
	);
}
