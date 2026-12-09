import React from "react";
import { Check } from "lucide-react";
import { CongressStepId, congressSteps } from "../constants/congress";
import { stepButton, stepsList } from "../styles";

type CongressStepsProps = {
	/** Phase the congress is currently in. Later steps are disabled. */
	currentPhase: CongressStepId;
	selected: CongressStepId;
	onSelect: (step: CongressStepId) => void;
};

const getStatusLabel = (step: CongressStepId, currentPhase: CongressStepId) => {
	if (step < currentPhase) return "Abgeschlossen";
	if (step === currentPhase) return "Aktuell";
	return "Demnächst";
};

/** Horizontal step navigation of the congress phases. */
const CongressSteps: React.FC<CongressStepsProps> = ({
	currentPhase,
	selected,
	onSelect
}) => (
	<div css={stepsList} role="tablist" aria-label="Phasen des Kongresses">
		{congressSteps.map((step) => {
			const isSelected = step.id === selected;
			const isCompleted = step.id < currentPhase;
			const isLocked = step.id > currentPhase;

			return (
				<button
					key={step.id}
					type="button"
					role="tab"
					id={`congress-step-${step.id}`}
					aria-selected={isSelected}
					aria-controls={`congress-step-panel-${step.id}`}
					disabled={isLocked}
					css={stepButton({
						selected: isSelected,
						completed: isCompleted,
						locked: isLocked
					})}
					onClick={() => onSelect(step.id)}
				>
					<span className="step-index">
						{isCompleted ? (
							<Check
								size={16}
								strokeWidth={3}
								aria-hidden="true"
							/>
						) : (
							step.id
						)}
					</span>
					<span>
						<span className="step-label">{step.label}</span>
						<span className="step-status">
							{getStatusLabel(step.id, currentPhase)}
						</span>
					</span>
				</button>
			);
		})}
	</div>
);

export default CongressSteps;
