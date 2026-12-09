import React from "react";
import { Button, Divider } from "@ui";
import { topline } from "@styles";
import CongressBox from "../../components/CongressBox";
import {
	abstractActions,
	abstractDeadline,
	abstractLead,
	abstractTopic,
	abstractTopics
} from "../../styles";
import {
	ABSTRACT_DEADLINE_LABEL,
	ABSTRACT_SUBMISSION_URL
} from "../../constants/congress";
import { CongressInfo } from "../../functions";

type CallForAbstractsProps = {
	congress: CongressInfo;
	completed?: boolean;
};

const topics: { title: string; text?: string }[] = [
	{ title: "Hämorrhoidalleiden und aktuelle Leitlinie" },
	{ title: "Perioperative Therapie beim kolorektalen Karzinom" },
	{ title: "Neue Therapiestrategien bei CED" },
	{ title: "Proktologie" },
	{
		title: "Sonstiges",
		text: "Abstracts zu allen weiteren Themen der Koloproktologie sind erwünscht."
	}
];

/** Step 2: call for abstracts. */
const CallForAbstracts: React.FC<CallForAbstractsProps> = ({
	congress,
	completed = false
}) => (
	<CongressBox completed={completed}>
		<div css={abstractLead}>
			<div>
				<div css={topline}>Kongress {congress.start.getFullYear()}</div>
				<h3>Call for Abstracts!</h3>
				<span css={abstractDeadline}>
					Einreichungsfrist {ABSTRACT_DEADLINE_LABEL}
				</span>
			</div>
			<div>
				<p>
					Jetzt Beiträge einreichen und Teil unseres Programms werden
					– ob mit einem <strong>Vortrag oder Poster</strong>. Wir
					freuen uns auf Ihre Ideen und neue Impulse.
				</p>
				<p>
					Reichen Sie Ihre wissenschaftlichen Arbeiten zu folgenden
					Themenschwerpunkten ein:
				</p>
			</div>
		</div>
		<Divider showLine={true} />
		<div css={abstractTopics}>
			{topics.map((topic) => (
				<div key={topic.title} css={abstractTopic}>
					<h4>{topic.title}</h4>
					{topic.text && <p>{topic.text}</p>}
				</div>
			))}
		</div>
		<div>
			<p>
				Auch Nachwuchswissenschaftlerinnen und -wissenschaftler sind
				herzlich eingeladen, Abstracts <strong>zu allen Themen</strong>{" "}
				der Koloproktologie einzureichen.
			</p>
		</div>
		<div css={abstractActions}>
			<Button
				text="Zur Kongressseite 2027"
				size="large"
				externalLink={congress.link}
			/>
			<a
				href={ABSTRACT_SUBMISSION_URL}
				target="_blank"
				rel="noreferrer"
				css={{ margin: "0 !important" }}
			>
				Hinweise zur Abstract-Einreichung
			</a>
		</div>
	</CongressBox>
);

export default CallForAbstracts;
