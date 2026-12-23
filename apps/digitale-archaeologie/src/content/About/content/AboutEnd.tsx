import { Field, Section } from "@repo/core";
import { AllProjectsButton, ScrollEnd } from "@components";

export function AboutEnd() {
	return (
		<Section id="about_end" label="Ende Über uns">
			<ScrollEnd>
				<h2>
					<Field id="title" label="Titel">
						Alle Projekte
					</Field>
				</h2>
				<AllProjectsButton>
					<Field id="button" label="Button">
						Gehe zu allen Projekten
					</Field>
				</AllProjectsButton>
			</ScrollEnd>
		</Section>
	);
}
