import {
	CollectionField,
	Field,
	ImageField,
	RichTextField,
	Section
} from "@repo/core";
import { ScrollWrapper } from "@ui";
import { AboutEnd } from "./content/AboutEnd";
import styles from "./About.module.scss";

export function About() {
	return (
		<section className="page">
			<ScrollWrapper>
				<Section id="about" label="About us">
					<div className={styles.content}>
						<div className={styles.title}>
							<h1>
								<Field id="title" label="Titel">
									Link 3D
								</Field>
							</h1>
							<p>
								<Field id="subtitle" label="Untertitel">
									Digitale Archäologie
								</Field>
							</p>
						</div>
						<div>
							<p className="uppercase">
								<Field id="presentation-title" label="Über uns">
									Über uns
								</Field>
							</p>
							<div>
								<RichTextField
									id="presentation"
									label="Präsentation"
								>
									Wir streben nach der Kombination technischer
									Kompetenz mit visueller Exzellenz, um die
									Vergangheit wieder aufleben zu lassen. Der
									Umgang mit Medien und Didaktik ist unser
									Beruf - mit den traditionellen wie auch den
									inzwischen nicht mehr so ganz
									&quot;neuen&quot; Medien. Darum können Sie
									hier zu Recht auch Besonderes von uns
									erwarten. Von der Beratung bis zur
									Ausführung, von der klassischen
									Ausstellungstafel bis zur interaktiven
									Installation.
								</RichTextField>
							</div>
						</div>
					</div>
					<div>
						<div className={styles.team_image}>
							<ImageField id="team-image" label="Team Bild" />
						</div>
					</div>
					<div className={styles.content}>
						<div className={styles.text_content}>
							<RichTextField
								id="team-text"
								label="Team Text"
								className={styles.text_content}
							>
								<p>
									Unser täglicher Antrieb ist es Menschen eine
									neue Perspektive auf die Gegenwart und
									Vergangenheit zu geben.
								</p>
							</RichTextField>
						</div>
					</div>
					<div className={styles.content}>
						<div className={styles.service_image}>
							<ImageField
								id="service-image"
								label="Service Bild"
							/>
						</div>
					</div>
					<div className={styles.content}>
						<div className={styles.services_container}>
							<CollectionField id="services" label="Services">
								<div>
									<p className="uppercase">
										<Field
											id="service-title"
											label="Service Titel"
										>
											Service Titel
										</Field>
									</p>
									<p>
										<Field
											id="service-description"
											label="Service Beschreibung"
										>
											Service Beschreibung
										</Field>
									</p>
								</div>
							</CollectionField>
						</div>
					</div>
				</Section>
				<AboutEnd />
			</ScrollWrapper>
		</section>
	);
}
