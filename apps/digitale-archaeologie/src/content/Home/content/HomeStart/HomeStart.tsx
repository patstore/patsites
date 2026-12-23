import { Field, Section } from "@repo/core";
import styles from "./HomeStart.module.scss";

export function HomeStart() {
	return (
		<Section id="home_start" label="Start">
			<div className={styles.home_start_container}>
				<h1>
					<Field id="title" label="Titel">
						Digitale
						<br />
						Archäologie
					</Field>
				</h1>
				<p>
					<Field id="service-1" label="Leistung 1">
						3D-Rekonstruktion
					</Field>
					<br />
					<Field id="service-2" label="Leistung 2">
						Stereoskopie
					</Field>
					<br />
					<Field id="service-3" label="Leistung 3">
						Modellbau
					</Field>
					<br />
					<Field id="service-4" label="Leistung 4">
						VR Interactive
					</Field>
				</p>
			</div>
		</Section>
	);
}
