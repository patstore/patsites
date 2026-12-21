import type { CSSProperties, ReactNode } from "react";

export type TrackDirection = "horizontal" | "vertical";

export type TrackProps = {
	/** CSS height of the track. */
	height: string;
	/** CSS width of the track. */
	width: string;
	/** Scroll axis. */
	direction: TrackDirection;
	/** CSS top offset. Use `auto` when the edge should stay unset. */
	top: string;
	/** CSS right offset. */
	right: string;
	/** CSS bottom offset. */
	bottom: string;
	/** CSS left offset. */
	left: string;
	/**
	 * Slides rendered inside the track. Pass a fragment so each child
	 * becomes one direct item.
	 */
	children: ReactNode;
	/** Remembers the scroll position across unmounts, for example route changes. */
	id?: string;
	gap?: string;
	label?: string;
	className?: string;
	onIndexChange?: (index: number) => void;
	/**
	 * Drifts slowly from the start of the track toward the end.
	 * When `animateIn` is also set, the drift begins after that entrance finishes.
	 */
	inertia?: boolean;
	/**
	 * On mount, eases into place from the direction the track scrolls toward.
	 * The move lasts about three seconds.
	 */
	animateIn?: boolean;
	trackStyles?: CSSProperties;
};
