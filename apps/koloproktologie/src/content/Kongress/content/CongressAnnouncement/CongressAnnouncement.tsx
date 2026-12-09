import React from "react";
import CongressBox from "../../components/CongressBox";
import {
	announcementBox,
	announcementSide,
	announcementSociety,
	announcementText,
	announcementWatermark,
	announcementYear
} from "../../styles";
import { CongressInfo } from "../../functions";
import { congressFallback } from "../../constants/congress";
import logo from "./images/logo.webp";

type CongressAnnouncementProps = {
	congress: CongressInfo;
	completed?: boolean;
};

/** Step 1: save the date announcement of the congress. */
const CongressAnnouncement: React.FC<CongressAnnouncementProps> = ({
	congress,
	completed = false
}) => {
	const [, city] = congress.location.split(", ");

	return (
		<CongressBox completed={completed} css={announcementBox}>
			<img css={announcementWatermark} src={logo} alt="" aria-hidden />
			<div css={announcementText}>
				<p className="announcement-kicker">53. Deutscher</p>
				<h2 className="announcement-banner">
					<span>Koloproktologen-Kongress</span>
					<span className="announcement-city">
						{city || congressFallback.city}
					</span>
				</h2>
				<p className="announcement-date">{congress.date}</p>
				<p className="announcement-venue">
					{congressFallback.venue}
					<br />
					{city || congressFallback.city}
				</p>
				<p className="announcement-save">Save the date</p>
			</div>
			<div css={announcementSide}>
				<div css={announcementYear} aria-hidden>
					{congress.start.getFullYear()}
				</div>
				<div css={announcementSociety}>
					<img src={logo} alt="" aria-hidden />
					<p>
						Deutsche Gesellschaft für
						<br />
						Koloproktologie (DGK)
					</p>
				</div>
			</div>
		</CongressBox>
	);
};

export default CongressAnnouncement;
