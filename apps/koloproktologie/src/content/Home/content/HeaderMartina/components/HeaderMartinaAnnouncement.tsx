import { Button } from "@ui";
import { motion } from "motion/react";
import { headerMartinaVariants } from "../constants/variants";
import type { HeaderMartinaAnnouncementContent } from "../constants/announcements";
import {
	headerMartinaAnnouncement,
	headerMartinaAnnouncementButton
} from "../styles";

const HeaderMartinaAnnouncement = ({
	title,
	text,
	buttonText,
	internalLink,
	externalLink
}: HeaderMartinaAnnouncementContent) => {
	return (
		<motion.article
			css={headerMartinaAnnouncement}
			variants={headerMartinaVariants}
		>
			<h3>{title}</h3>
			<p>{text}</p>
			<div css={headerMartinaAnnouncementButton}>
				<Button
					text={buttonText}
					internalLink={internalLink}
					externalLink={externalLink}
				/>
			</div>
		</motion.article>
	);
};

export default HeaderMartinaAnnouncement;
