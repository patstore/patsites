import settings from "@settings";
import { topline } from "@styles";
import { ContentBox, ContentContainer, FlexBox } from "@ui";
import React from "react";

const Grundkurs: React.FC = () => {
	return (
		<ContentContainer>
			<FlexBox direction="column" align="start" gap={"0"} hasFullWidth>
				<div css={topline}>Unsere Schwerpunkte</div>
				<h2>
					Wissen vertiefen. <br />
					Berufspolitik mitgestalten.
				</h2>
				<h3>Deutscher Koloproktologen Kongress 2027</h3>
				<h4 css={{ fontWeight: 600 }}>
					11. - 13. März - Kongress am Park Augsburg - HYBRID
				</h4>
			</FlexBox>
			<FlexBox
				direction="row"
				align="stretch"
				changeToColumn
				gap={settings.sizes.medium}
			>
				<ContentBox
					label="Grundkurs"
					title="Die Basis für Ihre Praxis"
					text="Grundlagen der Koloproktologie verständlich und praxisnah vertiefen."
					image="/20260312-51.webp"
					buttonText="Zum Kursprogramm"
					buttonBackground={settings.colors.primary}
					externalLink="https://www.koloproktologen-kongress.de/index.php"
				>
					<div css={{ paddingTop: "34px", paddingBottom: "12px" }}>
						<p>
							11. März 2027 - 9:00 - 17:00 Uhr <br />
							Kongress am Park Augsburg
						</p>
					</div>
				</ContentBox>
				<ContentBox
					label="Aufbaukurs"
					title="How I do it?"
					text="Erfahrene Referenten stellen ihr Vorgehen vor - von Sklerosierung und Ligatur bis zur Fistelchirurgie."
					image="/aufbaukurs.jpg"
					externalLink="https://www.koloproktologen-kongress.de/index.php"
					buttonText="Zum Kursprogramm"
					buttonBackground={settings.colors.primary}
				>
					<div
						css={{
							paddingTop: settings.sizes.medium,
							paddingBottom: "12px"
						}}
					>
						<p>
							11. März 2027 - 14:00 - 17:00 Uhr <br />
							Kongress am Park Augsburg
						</p>
					</div>
				</ContentBox>
				<ContentBox
					label="Berufspolitisches  Seminar"
					title="Berufspolitik im Fokus"
					text="Drei Jahre Hybrid-DRG - was bleibt offen? Ambulante Koloskopie und Stand der GOÄ-Novellierung."
					image="/grundkurs.jpg"
					buttonText="Zum Seminarprogramm"
					buttonBackground={settings.colors.primary}
					externalLink="https://www.koloproktologen-kongress.de/index.php"
				>
					<div css={{ paddingTop: settings.sizes.medium }}>
						<p css={{ marginBlockEnd: "4px !important" }}>
							13. März 2027 - 11:30 - 12:45 Uhr <br />
							Kongress am Park Augsburg
						</p>
						<p
							css={{
								fontSize: "10px !important",
								fontWeight: "bold !important",
								marginBlockEnd: "0 !important",
								marginBottom: 0
							}}
						>
							*Für BCD Mitglieder kostenfrei.
						</p>
					</div>
				</ContentBox>
			</FlexBox>
		</ContentContainer>
	);
};

export default Grundkurs;
