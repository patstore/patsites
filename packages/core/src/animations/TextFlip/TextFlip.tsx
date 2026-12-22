/** @jsxImportSource react */
import { useState, type CSSProperties } from "react";
import styles from "./TextFlip.module.scss";

export type TextFlipDirection = "up" | "down" | "left" | "right";

export type TextFlipProps = {
	/** Text shown while `showText` is false. */
	text: string;
	/** Text shown while `showText` is true. */
	nextText: string;
	/**
	 * Direction the text that is currently in the container leaves.
	 * The replacement enters from the opposite side.
	 */
	direction?: TextFlipDirection;
	/**
	 * Which string is in the container.
	 * `false` shows `text`. `true` shows `nextText`.
	 * Returning to the previous value reverses the swap:
	 * `text` comes back from the direction it left, and `nextText` leaves the other way.
	 */
	showText?: boolean;
	duration?: number;
	/** CSS timing function. `power1.out`, `power2.out`, and `power3.out` are accepted. */
	ease?: string;
	className?: string;
	/**
	 * Whether to use hover to switch the text.
	 */
	useHover?: boolean;
};

const CSS_EASE: Record<string, string> = {
	"power1.out": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
	"power2.out": "cubic-bezier(0.215, 0.61, 0.355, 1)",
	"power3.out": "cubic-bezier(0.165, 0.84, 0.44, 1)"
};

function cssEase(ease: string) {
	return CSS_EASE[ease] ?? ease;
}

function directionClass(direction: TextFlipDirection) {
	if (direction === "down") {
		return styles.down;
	}
	if (direction === "left") {
		return styles.left;
	}
	if (direction === "right") {
		return styles.right;
	}
	return styles.up;
}

export function TextFlip({
	text,
	nextText,
	direction = "up",
	showText = false,
	duration = 0.6,
	ease = "power3.out",
	className,
	useHover = true
}: TextFlipProps) {
	const [switchText, setSwitchText] = useState(false);
	const swapped = showText || (useHover && switchText);

	return (
		<span
			onMouseEnter={useHover ? () => setSwitchText(true) : undefined}
			onMouseLeave={useHover ? () => setSwitchText(false) : undefined}
			className={[
				styles.clip,
				directionClass(direction),
				swapped && styles.swapped,
				className
			]
				.filter(Boolean)
				.join(" ")}
			style={
				{
					"--text-flip-duration": `${duration}s`,
					"--text-flip-ease": cssEase(ease)
				} as CSSProperties
			}
		>
			<span
				className={[styles.layer, styles.current].join(" ")}
				aria-hidden={useHover ? switchText : showText}
			>
				{text}
			</span>
			<span
				className={[styles.layer, styles.next].join(" ")}
				aria-hidden={useHover ? !switchText : !showText}
			>
				{nextText}
			</span>
		</span>
	);
}
