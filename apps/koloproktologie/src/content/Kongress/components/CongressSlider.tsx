import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CongressStepId } from "../constants/congress";
import { CongressInfo } from "../functions";
import {
	CallForAbstracts,
	CongressAnnouncement,
	CongressPreview,
	CongressReview
} from "../content";
import { sliderSlide, sliderViewport } from "../styles";

type CongressSliderProps = {
	congress: CongressInfo;
	currentPhase: CongressStepId;
	selected: CongressStepId;
	/** 1 slides in from the right, -1 slides in from the left. */
	direction: 1 | -1;
};

const variants = {
	enter: (direction: number) => ({
		x: direction > 0 ? "100%" : "-100%",
		opacity: 0
	}),
	center: { x: 0, opacity: 1 },
	exit: (direction: number) => ({
		x: direction > 0 ? "-100%" : "100%",
		opacity: 0
	})
};

/** Horizontal slider that shows the content of the selected step. */
const CongressSlider: React.FC<CongressSliderProps> = ({
	congress,
	currentPhase,
	selected,
	direction
}) => {
	const reduceMotion = useReducedMotion();
	const completed = selected < currentPhase;

	const renderStep = () => {
		switch (selected) {
			case 1:
				return (
					<CongressAnnouncement
						congress={congress}
						completed={completed}
					/>
				);
			case 2:
				return (
					<CallForAbstracts
						congress={congress}
						completed={completed}
					/>
				);
			case 3:
				return <CongressPreview completed={completed} />;
			case 4:
				return <CongressReview completed={completed} />;
		}
	};

	return (
		<div css={sliderViewport}>
			<AnimatePresence
				initial={false}
				custom={direction}
				mode="popLayout"
			>
				<motion.div
					key={selected}
					css={sliderSlide}
					id={`congress-step-panel-${selected}`}
					role="tabpanel"
					aria-labelledby={`congress-step-${selected}`}
					custom={direction}
					variants={variants}
					initial="enter"
					animate="center"
					exit="exit"
					transition={
						reduceMotion
							? { duration: 0 }
							: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
					}
				>
					{renderStep()}
				</motion.div>
			</AnimatePresence>
		</div>
	);
};

export default CongressSlider;
