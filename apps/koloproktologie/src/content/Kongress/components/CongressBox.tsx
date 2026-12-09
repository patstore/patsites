import React from "react";
import { Check } from "lucide-react";
import { completedBadge, congressBox } from "../styles";

type CongressBoxProps = {
	children: React.ReactNode;
	/** Shows a checkmark in the top right corner. */
	completed?: boolean;
	className?: string;
};

/** White content box shared by all congress steps. */
const CongressBox: React.FC<CongressBoxProps> = ({
	children,
	completed = false,
	className
}) => (
	<div css={congressBox} className={className}>
		{completed && (
			<span
				css={completedBadge}
				role="img"
				aria-label="Phase abgeschlossen"
				title="Phase abgeschlossen"
			>
				<Check size={18} strokeWidth={3} aria-hidden="true" />
			</span>
		)}
		{children}
	</div>
);

export default CongressBox;
