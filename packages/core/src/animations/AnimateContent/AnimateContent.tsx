/** @jsxImportSource react */
import {
	useMemo,
	useRef,
	type CSSProperties,
	type ElementType,
	type ReactNode
} from "react";
import { motion, type Transition } from "motion/react";
import { useInView } from "../useInView.ts";

export type AnimateContentProps = {
	children: ReactNode;
	trigger?: boolean;
	as?: ElementType;
	delay?: number;
	duration?: number;
	ease?: string;
	className?: string;
	style?: CSSProperties;
	once?: boolean;
	threshold?: number;
	moveIn?: { x: number; y: number };
	initial?: boolean;
};

const MOTION_EASE: Record<string, Transition["ease"]> = {
	"power1.out": [0.25, 0.46, 0.45, 0.94],
	"power2.out": [0.215, 0.61, 0.355, 1],
	"power3.out": [0.165, 0.84, 0.44, 1],
	"power1.inOut": [0.45, 0, 0.55, 1],
	"power2.inOut": [0.65, 0, 0.35, 1],
	"power3.inOut": [0.65, 0, 0.35, 1]
};

function resolveEase(ease: string): Transition["ease"] {
	return MOTION_EASE[ease] ?? (ease as Transition["ease"]);
}

const AnimateContent = ({
	children,
	trigger,
	as: Tag = "div",
	delay = 0,
	duration = 0.6,
	ease = "power3.inOut",
	className,
	style,
	once = true,
	threshold = 0.2,
	moveIn = { x: 0, y: 0 },
	initial = false
}: AnimateContentProps) => {
	const ref = useRef<HTMLElement>(null);
	const seen = useInView(ref, { once, threshold });
	const visible = initial ? true : seen && trigger !== false;
	const MotionTag = useMemo(() => motion.create(Tag), [Tag]);
	const hidden = { opacity: 0, x: moveIn.x, y: moveIn.y };
	const shown = { opacity: 1, x: 0, y: 0 };

	return (
		<MotionTag
			ref={ref}
			className={className}
			style={style}
			initial={hidden}
			animate={visible ? shown : hidden}
			transition={{
				duration,
				delay,
				ease: resolveEase(ease)
			}}
		>
			{children}
		</MotionTag>
	);
};

export default AnimateContent;
