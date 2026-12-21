import { Children, type CSSProperties, type ReactNode } from "react";
import type { TrackProps } from "./types.ts";
import { useTrackScroll } from "./useTrackScroll.ts";
import "./track.css";

function slideCount(children: ReactNode): number {
	return Children.toArray(children).length;
}

export function Track({
	height,
	width,
	direction,
	top,
	right,
	bottom,
	left,
	children,
	id = "track",
	gap,
	label,
	className,
	onIndexChange,
	inertia = false,
	animateIn = false,
	trackStyles
}: TrackProps) {
	const { rootRef, viewportRef, trackRef } = useTrackScroll({
		direction,
		id,
		childCount: slideCount(children),
		onIndexChange,
		inertia,
		animateIn
	});
	const style = {
		"--ui-track-width": width,
		"--ui-track-height": height,
		"--ui-track-top": top,
		"--ui-track-right": right,
		"--ui-track-bottom": bottom,
		"--ui-track-left": left,
		...(gap ? { "--ui-track-gap": gap } : null),
		trackStyles
	} as CSSProperties;

	return (
		<section
			ref={rootRef}
			id={id}
			className={[
				"ui-track",
				`ui-track--${direction}`,
				animateIn ? "ui-track--intro" : "",
				className
			]
				.filter(Boolean)
				.join(" ")}
			style={style}
			aria-label={label}
		>
			<div ref={viewportRef} className="ui-track-viewport" tabIndex={0}>
				<div ref={trackRef} className="ui-track-lane">
					{children}
				</div>
			</div>
		</section>
	);
}
