import { motion } from "motion/react";
import HeaderMartinaAnnouncement from "./components/HeaderMartinaAnnouncement";
import HeaderMartinaEvent from "./components/HeaderMartinaEvent";
import { headerMartinaAnnouncements } from "./constants/announcements";
import { headerMartinaEvents } from "./constants/content";
import {
	headerMartinaStaggerVariants,
	headerMartinaVariants
} from "./constants/variants";
import logo from "./images/logo.webp";
import {
	headerMartinaContainer,
	headerMartinaEvents as headerMartinaEventsStyle,
	headerMartinaIntro,
	headerMartinaIntroImage,
	headerMartinaIntroLogo,
	headerMartinaIntroText,
	headerMartinaProgram,
	headerMartinaStage,
	headerMartinaStageImage
} from "./styles";
import { Default, Preview, PreviewWrapper } from "@repo/ui";
import { CONGRESS_PROGRAM_URL } from "./constants/content";
import { Button } from "@ui";
import impulsePerspektiven from "./images/start_11_2026.png";
import kongressCenter from "./images/haupteingang.jpg";

const HeaderMartina = () => {
	return (
		<PreviewWrapper>
			<Preview>
				<div css={headerMartinaContainer}>
					<div css={headerMartinaIntro}>
						<div css={headerMartinaIntroText}>
							<img
								css={headerMartinaIntroLogo}
								src={logo}
								alt=""
								aria-hidden="true"
							/>
							<h1>
								<strong>Impulse.</strong>
								<strong>Perspektiven.</strong>
								<span css={{ fontSize: "36px !important" }}>
									Ein gemeinsames Programm.
								</span>
							</h1>
							<hr />
							<h2
								css={{
									fontSize: "18px !important",
									fontWeight: "500 !important"
								}}
							>
								53. Deutscher Koloproktologen-Kongress •
								Augsburg 2027
							</h2>
							<p>
								Herzlichen Dank an alle, die mit ihren
								wissenschaftlichen Beiträgen das Programm aktiv
								mitgestalten!
							</p>
						</div>
						<motion.div
							css={headerMartinaProgram}
							variants={headerMartinaStaggerVariants}
							initial="initial"
							animate="animate"
						>
							{headerMartinaAnnouncements.map((announcement) => (
								<HeaderMartinaAnnouncement
									key={announcement.title}
									{...announcement}
								/>
							))}
						</motion.div>
					</div>
					<section css={headerMartinaStage}>
						<img
							css={headerMartinaStageImage}
							src={kongressCenter}
							alt="Kongress am Park in Augsburg am Abend, Veranstaltungsort des Koloproktologen-Kongresses 2027"
						/>
						<motion.div
							css={headerMartinaEventsStyle}
							variants={headerMartinaStaggerVariants}
							initial="initial"
							animate="animate"
						>
							{headerMartinaEvents.map((event) => (
								<HeaderMartinaEvent
									key={event.title}
									title={event.title}
									meta={event.meta}
									link={event.link}
								/>
							))}
						</motion.div>
					</section>
				</div>
			</Preview>
			<Default>
				<div css={headerMartinaContainer}>
					<div css={headerMartinaIntro}>
						<img
							css={headerMartinaIntroImage}
							src={impulsePerspektiven}
							alt="Impulse. Perspektiven. Ein gemeinsames Programm. Call for Abstracts abgeschlossen. 53. Deutscher Koloproktologen-Kongress, Augsburg 2027"
						/>
						<motion.div
							css={[
								headerMartinaProgram,
								{
									alignSelf: "center !important",
									paddingBottom: "0 !important",
									paddingTop: "60px"
								}
							]}
							variants={headerMartinaVariants}
							initial="initial"
							animate="animate"
						>
							<Button
								text="Themen der Hauptsitzungen"
								externalLink={CONGRESS_PROGRAM_URL}
							/>
						</motion.div>
					</div>
					<section css={headerMartinaStage}>
						<img
							css={headerMartinaStageImage}
							src={kongressCenter}
							alt="Kongress am Park in Augsburg am Abend, Veranstaltungsort des Koloproktologen-Kongresses 2027"
						/>
						<motion.div
							css={headerMartinaEventsStyle}
							variants={headerMartinaStaggerVariants}
							initial="initial"
							animate="animate"
						>
							{headerMartinaEvents.map((event) => (
								<HeaderMartinaEvent
									key={event.title}
									title={event.title}
									meta={event.meta}
									link={event.link}
								/>
							))}
						</motion.div>
					</section>
				</div>
			</Default>
		</PreviewWrapper>
	);
};

export default HeaderMartina;
