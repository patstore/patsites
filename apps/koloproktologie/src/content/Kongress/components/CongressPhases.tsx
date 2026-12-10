import React, { useState } from "react";
import settings from "@settings";
import { ContentContainer } from "@ui";
import { CongressStepId } from "../constants/congress";
import { CongressInfo } from "../functions";
import CongressSteps from "./CongressSteps";
import CongressSlider from "./CongressSlider";

type CongressPhasesProps = {
	congress: CongressInfo;
	/** Phase the congress is currently in. */
	currentPhase: CongressStepId;
};

/**
 * Step navigation plus content slider. Only the current phase is shown
 * initially; previous phases can be selected, upcoming ones can not.
 */
const CongressPhases: React.FC<CongressPhasesProps> = ({
	congress,
	currentPhase
}) => {
	const [selected, setSelected] = useState<CongressStepId>(currentPhase);
	const [direction, setDirection] = useState<1 | -1>(1);

	const handleSelect = (step: CongressStepId) => {
		if (step > currentPhase || step === selected) {
			return;
		}
		setDirection(step > selected ? 1 : -1);
		setSelected(step);
	};

	return (
		<>
			<ContentContainer noPaddingTop>
				<div css={{ width: "100%", paddingTop: "30px" }}>
					<CongressSteps
						currentPhase={currentPhase}
						selected={selected}
						onSelect={handleSelect}
					/>
				</div>
				<CongressSlider
					congress={congress}
					currentPhase={currentPhase}
					selected={selected}
					direction={direction}
				/>
			</ContentContainer>
		</>
	);
};

export default CongressPhases;
