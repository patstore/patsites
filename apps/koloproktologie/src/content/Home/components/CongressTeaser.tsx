import { Button, ContentContainer, Divider, FlexBox } from "@ui";
import { useState } from "react";
import {
	congressLead,
	congressProgram,
	programFormats,
	programTopic,
	programTopics
} from "../styles";
import settings from "@settings";
import { topline } from "@styles";

const formats = [
	"Hauptsitzungen",
	"Freie Vorträge",
	"Modulkurs (1-4)",
	"Einsteiger-Kurs",
	"Anale Dysplasie und HRA",
	"Junge Koloproktologie",
	"Grundkurs (Hybrid) Aufbaukurs",
	"Beckenboden interdisziplinär",
	"Anorektale Endosonographie und Beckenbodensonographie",
	"Proktologische Dermatologie",
	"Berufspolitisches Seminar",
	"ePoster",
	"Fortbildung für Pflegekräfte"
];

const CongressTeaser = ({ isExtended }: { isExtended?: boolean }) => {
	const [isOpen, setIsOpen] = useState(isExtended ? true : false);

	const handleClick = () => {
		setIsOpen(!isOpen);
	};

	return (
		<ContentContainer largeBackground={settings.colors.primaryLight}>
			<div css={{ width: "100%" }} id="preview">
				<FlexBox direction="row" gap="30px">
					<div css={{ flex: "1" }}>
						<h2
							css={{
								fontWeight: "600 !important",
								fontSize: "21px !important"
							}}
						>
							Neue Perspektiven, neue Therapien:
							<br />
							Was die Darmmedizin heute leisten kann
						</h2>
					</div>
					<div css={{ flex: "1" }}>
						<h3>Ein Ausblick auf die Kongressthemen 2027</h3>
						<div>
							<p>
								Hämorrhoidalleiden, chronisch-entzündliche
								Darmerkrankungen und Darmkrebs gehören zu den
								Erkrankungen, die viele Menschen unmittelbar
								betreffen. Welche Behandlungsmöglichkeiten
								bietet die moderne Medizin? Was hat sich in der
								Therapie verändert?
							</p>
						</div>
						{!isExtended && (
							<Button
								text={
									isOpen ? "Weniger anzeigen" : "Weiter lesen"
								}
								size="medium"
								onClick={handleClick}
							/>
						)}
					</div>
				</FlexBox>

				{isOpen === true && (
					<>
						<div css={congressProgram}>
							<div css={congressLead}>
								<div>
									<div css={topline}>
										11. - 13. März 2027 / Augsburg
									</div>
									<h3>
										Der Kongress rückt diese Fragen ins
										Zentrum der{" "}
										<strong>
											koloproktologischen Fachwelt
										</strong>{" "}
										und lädt zum interdisziplinären
										Austausch ein.
									</h3>
								</div>
								<div
									css={{
										display: "flex",
										flexDirection: "column",
										gap: settings.sizes.medium
									}}
								>
									<p>
										Am Beispiel des{" "}
										<strong>Hämorrhoidalleiden</strong>{" "}
										zeigt das Kongressprogramm, was die
										Empfehlungen der aktuellen Leitlinie für
										die Praxis bedeuten. Welche Beschwerden
										lassen sich konservativ behandeln? Wann
										ist ein operativer Eingriff sinnvoll?
										Und welche Verfahren versprechen
										langfristig gute Ergebnisse?
									</p>
								</div>
							</div>
							<Divider showLine={true} />
							<div>
								<h3>Schwerpunkte des Programms 2027</h3>
								<p>
									In Hauptsitzungen, Vorträgen und
									Poster-Präsentationen dreht sich alles
									darum, aktuelles Wissen direkt in die
									tägliche Patientenversorgung zu übertragen:
								</p>
							</div>
							<div css={programTopics}>
								<div css={programTopic}>
									<h4>
										Hämorrhoidalleiden & aktuelle Leitlinie
									</h4>
									<p>
										Das wissenschaftliche Programm stellt
										die aktuelle Leitlinie vor, erläutert
										die wissenschaftlichen Grundlagen ihrer
										Empfehlungen und ordnet sie für den
										Behandlungsalltag ein.
									</p>
								</div>
								<div css={programTopic}>
									<h4>Darmkrebs</h4>
									<p>
										Moderne Behandlungskonzepte rund um die
										Operation sowie Möglichkeiten,
										verschiedene Therapien noch gezielter
										auf die jeweilige Erkrankung
										abzustimmen.
									</p>
								</div>
								<div css={programTopic}>
									<h4>
										Chronisch-entzündliche Darmerkrankungen,
										Acne inversa & Beckenboden
									</h4>
									<p>
										Neue Behandlungswege bei Morbus Crohn
										und Colitis ulcerosa, aktuelle
										Therapieansätze bei der
										chronisch-entzündlichen Hauterkrankung
										Acne inversa sowie moderne Diagnostik
										und Behandlung bei
										Beckenboden-Beschwerden.
									</p>
								</div>
							</div>
							<div>
								<h3>
									Gezielte Fortbildung für unterschiedliche
									Bedürfnisse
								</h3>
								<ul css={programFormats}>
									{formats.map((format) => (
										<li key={format}>{format}</li>
									))}
								</ul>
								<Divider showLine={false} />
								<p>
									Neben den wissenschaftlichen Hauptsitzungen
									und freien Vorträgen bietet der Kongress ein
									vielfältiges Fortbildungsprogramm. Der
									bisherige Postgraduiertenkurs wird als
									flexibler Modulkurs mit den Modulen 1 bis 4
									angeboten. Seine thematischen Schwerpunkte
									wechseln im zweijährigen Rhythmus und
									umfassen unter anderem das kolorektale
									Karzinom, chronisch-entzündliche
									Darmerkrankungen sowie funktionelle und
									proktologische Erkrankungen. Zum Programm
									gehören auch der Einsteiger-Kurs „Anale
									Dysplasie und HRA“ und das Seminar „Junge
									Koloproktologie“.
								</p>
								<p>
									Hinzu kommen der koloproktologische
									Grundkurs im Hybridformat (vor Ort und im
									Livestream) und der koloproktologische
									Aufbaukurs. Weitere Seminare widmen sich dem
									Beckenboden aus interdisziplinärer Sicht,
									der anorektalen Endosonographie und
									Beckenbodensonographie, der proktologischen
									Dermatologie sowie berufspolitischen Fragen.
									ePoster-Präsentationen und spezielle
									Fortbildungsangebote für Pflegekräfte und
									das gesamte interdisziplinäre
									Behandlungsteam ergänzen das
									Kongressprogramm.
								</p>
								<p>
									Erleben Sie einen praxisnahen Kongress und
									erweitern Sie Ihr Fachwissen: mit wertvollen
									Impulsen für das gesamte Behandlungsteam.
								</p>
							</div>
							<div>
								<Button
									text="Zum Kongressprogramm"
									size="large"
									externalLink="https://www.koloproktologen-kongress.de/content.php?flDay=false"
								/>
							</div>
						</div>
					</>
				)}
			</div>
		</ContentContainer>
	);
};

export default CongressTeaser;
