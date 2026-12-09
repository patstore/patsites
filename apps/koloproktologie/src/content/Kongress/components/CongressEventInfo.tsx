import React from "react";
import settings from "@settings";
import { Button, ContentContainer } from "@ui";
import { eventInfoButton, eventInfoGrid, eventInfoItem } from "../styles";
import { CongressInfo } from "../functions";

type CongressEventInfoProps = {
	congress: CongressInfo;
};

/** Date, time, place and link of the upcoming congress. */
const CongressEventInfo: React.FC<CongressEventInfoProps> = ({ congress }) => (
	<ContentContainer largeBackground={settings.colors.light}>
		<div css={eventInfoGrid}>
			<div css={eventInfoItem}>
				<span>Datum</span>
				<strong>{congress.date}</strong>
			</div>
			<div css={eventInfoItem}>
				<span>Uhrzeit</span>
				<strong>{congress.time}</strong>
			</div>
			<div css={eventInfoItem}>
				<span>Ort</span>
				<strong>{congress.location}</strong>
			</div>
			<div css={eventInfoButton}>
				<Button
					text="Zur Kongressseite 2027"
					size="large"
					externalLink={congress.link}
				/>
			</div>
		</div>
	</ContentContainer>
);

export default CongressEventInfo;
