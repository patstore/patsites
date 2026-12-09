import React, { useState } from "react";
import { SwitchButton } from "@ui";
import CongressBox from "../../components/CongressBox";
import { reviewPanel, reviewSwitch } from "../../styles";

type ReviewView = { value: "video" | "gallery" | "article"; label: string };

const reviewViews: ReviewView[] = [
	{ value: "video", label: "Video" },
	{ value: "gallery", label: "Bildergalerie" },
	{ value: "article", label: "Artikel" }
];

type CongressReviewProps = {
	completed?: boolean;
};

/**
 * Step 4: review of the congress. Only available once the congress is over.
 * The content of the individual views is added later.
 */
const CongressReview: React.FC<CongressReviewProps> = ({
	completed = false
}) => {
	const [view, setView] = useState<ReviewView>(reviewViews[0]);

	return (
		<CongressBox completed={completed}>
			<div css={reviewSwitch} role="group" aria-label="Rückblick-Ansicht">
				{reviewViews.map((reviewView) => (
					<SwitchButton
						key={reviewView.value}
						text={reviewView.label}
						initialState={reviewView}
						state={view}
						onClick={(selected) => setView(selected as ReviewView)}
					/>
				))}
			</div>
			<div css={reviewPanel} data-view={view.value}>
				{/* TODO: Video / Bildergalerie / Artikel */}
			</div>
		</CongressBox>
	);
};

export default CongressReview;
