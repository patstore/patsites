import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Button, ContentContainer, Divider } from "@ui";
import {
	eventInfoButton,
	eventInfoGrid,
	eventInfoItem,
	headlineContainer
} from "../styles";
import { CongressInfo } from "../functions";
import settings from "@settings";
import { tag } from "@styles";

type CongressEventInfoProps = {
	congress: CongressInfo;
};

/** Date, time, place and link of the upcoming congress. */
const CongressEventInfo: React.FC<CongressEventInfoProps> = ({ congress }) => (
	<ContentContainer noPaddingBottom>
		<div css={headlineContainer}>
			<h1>{congress.title}</h1>
		</div>
		<div css={eventInfoGrid}>
			<div css={[eventInfoItem, tag]}>
				<Calendar
					size={18}
					aria-hidden="true"
					color={settings.colors.primary}
				/>
				<strong>{congress.date}</strong>
			</div>
			<div css={[eventInfoItem, tag]}>
				<Clock
					size={18}
					aria-hidden="true"
					color={settings.colors.primary}
				/>
				<strong>{congress.time}</strong>
			</div>
			<div css={[eventInfoItem, tag]}>
				<MapPin
					size={18}
					aria-hidden="true"
					color={settings.colors.primary}
				/>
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
		<Divider showLine />
	</ContentContainer>
);

export default CongressEventInfo;
